// Card 1 of the Seven Sisters Conservatoire film on two folk traditions of Assam: Kushan Gaan. Night over an open field;
// a circle of trodden earth ringed by lamps, a loose ring of small warm points around it (the audience), and in the
// middle a few lights moving (the troupe). The camera comes down into the circle to one amber light (the Mul), then holds
// a long close view of a single string: a line of light (the bow) draws across it and the string rings as a standing
// wave, seen as a long exposure would see it. Then the troupe: a smaller silver light (the Dowari) answers the amber one,
// a soft row of dim amber lights (the Pails) echoes it, and pulses spread over the ground from the drummers (the khol).
// Performers are lights only. Composed for 720x1280 first, 1280x720 second. A lab scene component (see ../harness.js for
// the contract). render(t) is a pure function of t. Apache-2.0. By c.productions.
export const meta = {
  id: 'ssc-bena',
  title: 'Kushan Gaan: the bena',
  beat: 'A ring of lamps in a night field; inside it one amber light leads with a single bowed string, a silver light answers, a row of lights echoes and the drums pulse through the ground.',
  seconds: 25,
  sources: [
    { claim: 'Kushan Gaan: Rajbongshi folk drama of the Ramayana, narrated in musical verses; the mool or geedal narrates, the doari is the jester', url: 'https://en.wikipedia.org/wiki/Kushan_dance', title: 'Kushan dance', publisher: 'Wikipedia' },
    { claim: 'The Mul carries a small one-stringed bowing instrument called Bena; Pails repeat the refrain; performances sometimes continue through the night in a circular space', url: 'https://arghadeepbarua.blogspot.com/2015/05/different-styles-of-folk-drama-of.html', title: 'Different styles of folk drama of Goalpara', publisher: 'A. Barua (2015 blog citing an Asom Sahitya Sabha paper)' },
  ],
};

// The words, exactly as the script gives them. A label is [name, rest]: the name in paper Semibold, the rest secondary.
const WORDS = {
  title: 'Kushan Gaan',
  folk: 'a folk drama of the Koch-Rajbongshi people',
  ramayana: ['the Ramayana:', ' sung, danced, acted'],
  mul: ['the Mul:', ' lead singer'],
  bena: ['bena:', ' one string, bowed'],
  dowari: ['Dowari:', ' comic assistant'],
  pails: ['Pails:', ' chorus'],
  khol: ['khol:', ' drum'],
};
// When each line is on screen [in, out], in seconds.
const SHOW = { title: [0.5, 9.1], folk: [2.3, 9.1], ramayana: [5.4, 9.1], mul: [9.7, 17.1], bena: [12.4, 17.1], dowari: [18.0, 26], pails: [20.5, 26], khol: [23.0, 26] };
const T = { dolly: [9, 11.2], irisIn: [10.7, 11.7], bowIn: 11.9, bowOff: 15.6, irisOut: [16.1, 17.0], dowari: 17.4, pails: 20.1, drums: 22.4, still: 24.6 };

// Line sizes are font sizes in canvas pixels at 720 wide (portrait) or 720 high (landscape). A capital in Inter is about
// 0.73 of the font size, so 36 px type gives 26 px capitals, which is what design asked the lines to measure.
const LINE_PX = 36;
const PAPER = '#f3ead8', SECOND = '#9aa3b8';
const KHOL = [0.722, 0.510, 0.227], AMBER = [0.949, 0.706, 0.353], SILVER = [0.788, 0.827, 0.851], ROSE = [0.949, 0.627, 0.482], INKW = [0.953, 0.918, 0.847];
const FONT = '"SSC Inter", Inter, system-ui, sans-serif';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const s5 = (x) => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k;
const win = (t, a, b, f = 0.5) => clamp(Math.min((t - a) / f, (b - t) / f));
function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// The world, in metres: lamps on a ring, the audience beyond, the troupe inside.
const R_LAMP = 6, N_LAMP = 28, N_AUD = 640, N_EMBER = 70, N_PAIL = 7, ARC_PTS = 56;
const MUL_HOME = [0, 1.0, 0], MUL_TROUPE = [-0.85, 0.95, 0.3], DOW_POS = [1.1, 0.8, -0.3];
const orbit = (t) => 0.9 + 0.035 * t;
// Call and response: amber from the Mul, silver back from the Dowari, each a moment after the other.
const CALLS = []; for (let k = 0; k < 9; k++) CALLS.push({ t: 17.75 + k * 0.82, mul: k % 2 === 0 });
const ARC_DUR = 0.62;
// The khol: two drummers, alternate beats, a pulse over the ground from each.
const BEATS = []; for (let k = 0; k < 8; k++) BEATS.push({ t: T.drums + 0.35 + k * 0.45, d: k % 2 });

// Design layouts, in pixels. Portrait keeps words below the top 8% and everything key above the bottom 26%;
// landscape keeps words in a left column below the top 8% and the bottom 20% clear.
const LAY = {
  port: { W: 720, H: 1280, fov: 62, fieldK: 1.14, shift: [0, 0.1], shift3: [0, 0.0], text: { x: 360, align: 'c', y: [140, 200, 244, 300] }, lab: { y: [140, 200, 260] },
    str: { A: [168, 700], B: [580, 290], amp: 62 }, troupeK: 1.0 },
  land: { W: 1280, H: 720, fov: 40, fieldK: 1.0, shift: [0.36, -0.04], shift3: [0.12, 0.0], text: { x: 70, align: 'l', y: [96, 154, 198, 252] }, lab: { y: [96, 156, 216] },
    str: { A: [520, 498], B: [1190, 250], amp: 56 }, troupeK: 1.0 },
};

async function loadInter() {
  try {
    await Promise.all([400, 600].map(async (w) => { const f = new FontFace('SSC Inter', `url(${new URL(`../newsreel-desk/fonts/inter-latin-${w}.woff2`, import.meta.url)}) format("woff2")`, { weight: String(w), style: 'normal' }); await f.load(); document.fonts.add(f); }));
  } catch (e) { /* falls back to system Inter or sans-serif */ }
}

export async function create({ canvas, THREE, reduced }) {
  await loadInter();
  const rnd = prng(20261129);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x12142e, 1); renderer.autoClear = false;
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  const world = new THREE.Scene(), cam = new THREE.PerspectiveCamera(45, 720 / 1280, 0.1, 400);
  const over = new THREE.Scene(), ortho = new THREE.OrthographicCamera(0, 720, 0, -1280, -10, 10);
  const quad = keep(new THREE.PlaneGeometry(2, 2)), unit = keep(new THREE.PlaneGeometry(1, 1));
  const V3 = (a) => new THREE.Vector3(...a);

  // the night sky behind everything: indigo, deeper at the top, a few faint stars
  const skyU = { uRes: { value: new THREE.Vector2(720, 1280) } };
  const sky = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ uniforms: skyU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.9999, 1.0); }',
    fragmentShader: `precision highp float; uniform vec2 uRes;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main(){ vec2 uv = gl_FragCoord.xy / uRes; vec3 c = mix(vec3(0.090, 0.098, 0.215), vec3(0.047, 0.051, 0.125), uv.y);
        vec2 g = floor(gl_FragCoord.xy / 9.0); float s = step(0.993, h(g)); vec2 f = fract(gl_FragCoord.xy / 9.0) - 0.5;
        c += vec3(0.75, 0.78, 0.9) * s * smoothstep(0.22, 0.0, length(f)) * (0.25 + 0.5 * h(g + 3.1));
        gl_FragColor = vec4(c, 1.0); }` })));
  sky.frustumCulled = false; sky.renderOrder = -10; world.add(sky);

  // the field: grass under moonless indigo, a circle of trodden earth, lamp light pooling on the ring, the performers'
  // light on the floor, and the khol's pulses spreading over the ground
  // in portrait, every light fades out above the band the player keeps for its pill and captions (68% down and below)
  const FADE = { value: new THREE.Vector2(1280, 1) };
  const fadeGL = 'float fadeK(){ float y = 1.0 - gl_FragCoord.y / uFade.x; return smoothstep(0.50, 0.67, y) * uFade.y; } float fadeY(){ return 1.0 - 0.97 * fadeK(); }';
  const gU = { uLamp: { value: 1 }, uMul: { value: new THREE.Vector4() }, uDow: { value: new THREE.Vector4() }, uRings: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) }, uLit: { value: 1 }, uFade: FADE };
  const groundGeo = keep(new THREE.PlaneGeometry(320, 320)); groundGeo.rotateX(-Math.PI / 2);
  const ground = new THREE.Mesh(groundGeo, keep(new THREE.ShaderMaterial({ uniforms: gU,
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `precision highp float; varying vec3 vW; uniform float uLamp, uLit; uniform vec4 uMul, uDow; uniform vec4 uRings[8]; uniform vec2 uFade; ${fadeGL}
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main(){ vec2 p = vW.xz; float r = length(p), th = atan(p.y, p.x), vD = distance(vW, cameraPosition);
        float grass = 0.55 * n(p * 2.3) + 0.3 * n(p * 7.0) + 0.15 * n(p * 0.35);
        vec3 alb = mix(vec3(0.16, 0.20, 0.22), vec3(0.36, 0.40, 0.34), grass * grass * 1.3);
        float earth = smoothstep(5.6, 4.9, r + 0.25 * (n(vec2(th * 6.0, 1.0)) - 0.5));
        alb = mix(alb, mix(vec3(0.30, 0.27, 0.25), vec3(0.40, 0.36, 0.32), n(p * 1.3) * 0.7 + n(p * 5.0) * 0.3), earth);
        vec3 amb = vec3(0.075, 0.085, 0.19);
        float seg = 6.2831853 / ${N_LAMP}.0, dth = mod(th + seg * 0.5, seg) - seg * 0.5;
        float dr = r - ${R_LAMP}.0, dl2 = dr * dr + pow(r * dth, 2.0);
        float pool = 1.3 * exp(-dl2 / 0.45) + 0.35 * exp(-dl2 / 3.0) + 0.30 * exp(-max(dr, 0.0) / 1.8) * smoothstep(2.0, ${R_LAMP}.0, r) + 0.30 * smoothstep(${R_LAMP + 1}.0, 0.0, r);
        vec3 light = amb + vec3(0.949, 0.706, 0.353) * pool * uLamp * 0.9;
        float dm = distance(p, uMul.xy); light += vec3(0.949, 0.706, 0.353) * uMul.z * 0.7 * exp(-dm * dm / 0.45);
        float dd = distance(p, uDow.xy); light += vec3(0.788, 0.827, 0.851) * uDow.z * 0.45 * exp(-dd * dd / 0.3);
        vec3 col = alb * light;
        float ring = 0.0; for (int i = 0; i < 8; i++){ vec4 R = uRings[i]; float d = distance(p, R.xy) - R.z; ring += R.w * (exp(-d * d / 0.03) + 0.35 * exp(-d * d / 0.5)); }
        col += vec3(0.722, 0.510, 0.227) * ring * 0.75;
        float fog = 1.0 - exp(-max(vD - 18.0, 0.0) * 0.03);
        col = mix(col, vec3(0.075, 0.082, 0.19), fog);
        col = mix(col * uLit, vec3(0.055, 0.060, 0.135) * uLit, fadeK());
        col += (h(gl_FragCoord.xy) - 0.5) * 2.0 / 255.0;
        gl_FragColor = vec4(col, 1.0); }` })));
  ground.frustumCulled = false; world.add(ground);

  // every light in the world is one point: lamps, audience, embers, performers, the arcs between them
  const NPTS = N_LAMP + N_AUD + N_EMBER + 2 + N_PAIL + 2 + ARC_PTS * 2;
  const pos = new Float32Array(NPTS * 3), col = new Float32Array(NPTS * 3), siz = new Float32Array(NPTS), hal = new Float32Array(NPTS);
  const pGeo = keep(new THREE.BufferGeometry());
  const aPos = new THREE.BufferAttribute(pos, 3), aCol = new THREE.BufferAttribute(col, 3), aSiz = new THREE.BufferAttribute(siz, 1), aHal = new THREE.BufferAttribute(hal, 1);
  [aPos, aCol, aSiz, aHal].forEach((a) => a.setUsage(THREE.DynamicDrawUsage));
  pGeo.setAttribute('position', aPos); pGeo.setAttribute('color', aCol); pGeo.setAttribute('size', aSiz); pGeo.setAttribute('halo', aHal);
  const pU = { uPx: { value: 600 }, uFade: FADE };
  const points = new THREE.Points(pGeo, keep(new THREE.ShaderMaterial({ uniforms: pU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec3 color; attribute float size, halo; uniform float uPx; varying vec3 vC; varying float vH, vCore;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); float px = size * uPx / -mv.z; gl_PointSize = clamp(px, 0.0, 512.0);
        vC = color * clamp(px / 2.5, 0.0, 1.0); vH = halo; vCore = clamp(2.2 / max(px, 1.0), 0.06, 0.5); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `precision highp float; varying vec3 vC; varying float vH, vCore; uniform vec2 uFade; ${fadeGL}
      void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard;
        float core = smoothstep(vCore * 1.6 + 0.08, vCore * 0.6, d), halo = exp(-d * d * 7.0) * vH * (1.0 - d);
        vec3 c = (vC * (core * 1.5 + halo) + vec3(1.0) * core * 0.35 * length(vC)) * fadeY();
        gl_FragColor = vec4(c, 1.0); }` })));
  points.frustumCulled = false; points.renderOrder = 2; world.add(points);

  // fixed seeds for everything that scatters
  const lampPh = Array.from({ length: N_LAMP }, () => [rnd() * 6.28, rnd() * 6.28, 0.8 + rnd() * 0.4]);
  const aud = Array.from({ length: N_AUD }, () => { const a = rnd() * Math.PI * 2, r = 7.4 + Math.pow(rnd(), 0.7) * 3.8; const c = rnd();
    return { a, r, y: 0.25 + rnd() * 0.35, ph: rnd() * 6.28, sp: 0.5 + rnd() * 1.5, b: 0.35 + rnd() * 0.5, delay: 0.9 + rnd() * 2.6, from: 2.5 + rnd() * 3, c: c < 0.7 ? AMBER : c < 0.9 ? KHOL : INKW }; });
  const emb = Array.from({ length: N_EMBER }, () => ({ lamp: Math.floor(rnd() * N_LAMP), ph: rnd(), per: 2.6 + rnd() * 2.4, dx: (rnd() - 0.5) * 0.6, dz: (rnd() - 0.5) * 0.6, h: 1.6 + rnd() * 1.8 }));
  const dancePh = Array.from({ length: N_PAIL }, (_, i) => ({ a: (i / N_PAIL) * Math.PI * 2 + rnd() * 0.3, b: rnd() * 6.28 }));

  // ---- the close view of the string: one full-frame shader in design pixels, revealed through an iris
  const cU = { uRes: { value: new THREE.Vector2(720, 1280) }, uK: { value: 1 }, uIris: { value: new THREE.Vector3(360, 640, 0) },
    uA: { value: new THREE.Vector2() }, uB: { value: new THREE.Vector2() }, uE: { value: 0 }, uW: { value: 0 }, uT: { value: 0 },
    uBowC: { value: new THREE.Vector2() }, uBowD: { value: new THREE.Vector2(1, 0) }, uBow: { value: new THREE.Vector3() }, uRest: { value: 1 },
    uBok: { value: Array.from({ length: 12 }, () => new THREE.Vector4()) } };
  const bok = Array.from({ length: 12 }, () => ({ x: rnd(), y: rnd() * 0.75, r: 40 + rnd() * 90, i: 0.25 + rnd() * 0.5, sp: (rnd() - 0.5) * 6 }));
  const close = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ uniforms: cU, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; uniform vec2 uRes, uA, uB, uBowC, uBowD; uniform vec3 uIris, uBow; uniform float uK, uE, uW, uT, uRest; uniform vec4 uBok[12];
      const float PI = 3.14159265;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float disp(float s, float ph){ return uE * (sin(PI * s) * cos(ph) + 0.22 * sin(2.0 * PI * s) * cos(2.0 * ph + 1.0) + 0.12 * sin(3.0 * PI * s) * cos(3.0 * ph + 2.1)); }
      void main(){ vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y); vec2 p = px / uK;
        float mask = smoothstep(uIris.z, uIris.z - 70.0, distance(px, uIris.xy));
        if (mask <= 0.0) discard;
        vec2 uv = px / uRes;
        vec3 c = mix(vec3(0.078, 0.086, 0.200), vec3(0.040, 0.044, 0.110), uv.y * 0.6 + 0.2 * uv.x);
        // far lamps out of focus behind the string
        for (int i = 0; i < 12; i++){ vec4 b = uBok[i]; float d = distance(px, b.xy); float disc = smoothstep(b.z, b.z - 3.0 * uK, d); c += vec3(0.949, 0.706, 0.353) * b.w * (0.035 * disc * (0.6 + 0.4 * d / b.z) + 0.02 * exp(-pow((d - b.z * 0.92) / (4.0 * uK), 2.0))); }
        vec2 d = uB - uA; float L = length(d); vec2 tt = d / L, nn = vec2(-tt.y, tt.x);
        float s = dot(p - uA, tt) / L, y = dot(p - uA, nn);
        float inS = smoothstep(-0.002, 0.004, s) * smoothstep(1.002, 0.996, s);
        vec3 amber = vec3(0.949, 0.706, 0.353), warm = vec3(1.0, 0.94, 0.80);
        // the long exposure: the lens of the fundamental, brightest at its edges where the string turns
        float env = abs(uE) * sin(PI * clamp(s, 0.0, 1.0)) * 1.08 + 0.001;
        float ay = abs(y), q = clamp(ay / env, 0.0, 0.999);
        float fill = step(ay, env) * clamp(1.0 / sqrt(1.0 - q * q), 0.0, 4.0) * 0.07 * smoothstep(1.0, 8.0, env);
        float edge = exp(-pow((ay - env) / 1.7, 2.0)) * 0.55 * smoothstep(2.0, 10.0, env);
        c += amber * (fill + edge) * inS;
        // the string now and a moment ago
        float core = 0.0, glow = 0.0;
        for (int k = 0; k < 6; k++){ float w = pow(0.6, float(k)); float yk = disp(s, uW - float(k) * 0.11); float e = y - yk;
          core += w * exp(-e * e / 1.3); glow += w * exp(-abs(e) / 7.0); }
        c += (warm * core * (0.75 + 0.25 * uRest) + amber * glow * 0.28) * inS;
        // the two ends: a small resonating glow at A, a quiet point at B
        float dA = distance(p, uA), dB = distance(p, uB);
        float res = clamp(uE / 40.0, 0.0, 1.0);
        c += amber * (exp(-dA * dA / 3000.0) * (0.22 + 0.5 * res) + exp(-dA * dA / 30.0) * 0.9);
        c += warm * exp(-dB * dB / 20.0) * 0.7 + amber * exp(-dB * dB / 600.0) * 0.18;
        // the bow: a line of light that slides along itself across the string
        vec2 bd = uBowD, bm = vec2(-bd.y, bd.x); vec2 r = p - uBowC; float al = dot(r, bd) - uBow.x, ac = dot(r, bm);
        float hb = uBow.y * 0.5, ends = smoothstep(hb, hb - 40.0, abs(al));
        float bow = (exp(-ac * ac / 0.9) * 0.9 + exp(-abs(ac) / 6.0) * 0.18) * ends * uBow.z;
        c += vec3(0.96, 0.93, 0.86) * bow;
        // where bow meets string
        vec2 cp = uBowC; float dc = distance(p, cp);
        float touch = uBow.z * step(abs(uBow.x), hb - 30.0) * clamp(uE / 15.0, 0.0, 1.0);
        c += warm * touch * (exp(-dc * dc / 40.0) * 0.9 + exp(-dc * dc / 900.0) * 0.25) * (0.85 + 0.15 * sin(uT * 37.0));
        // vignette and grain
        vec2 v = uv - 0.5; c *= 1.0 - 0.5 * smoothstep(0.25, 0.85, length(v * vec2(uRes.x / max(uRes.x, uRes.y), uRes.y / max(uRes.x, uRes.y)) * 1.6));
        c += (h(gl_FragCoord.xy + fract(uT)) - 0.5) * 2.0 / 255.0;
        gl_FragColor = vec4(c, mask); }` })));
  close.frustumCulled = false; close.renderOrder = 1; over.add(close);

  // a soft dark scrim under the words, from the top of the frame (portrait) or the left (landscape)
  const scrimU = { uRes: { value: new THREE.Vector2(720, 1280) }, uPort: { value: 1 }, uA: { value: 0 } };
  const scrim = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ uniforms: scrimU, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; uniform vec2 uRes; uniform float uPort, uA;
      void main(){ vec2 uv = vec2(gl_FragCoord.x / uRes.x, 1.0 - gl_FragCoord.y / uRes.y);
        float a = uPort > 0.5 ? smoothstep(0.30, 0.04, uv.y) : smoothstep(0.62, 0.0, uv.x) * smoothstep(0.62, 0.05, uv.y);
        gl_FragColor = vec4(0.047, 0.051, 0.12, a * (uPort > 0.5 ? 0.62 : 0.8) * uA); }` })));
  scrim.frustumCulled = false; scrim.renderOrder = 4; over.add(scrim);

  // words: drawn on canvas at twice the size, paper names, secondary rests, a soft dark shadow for contrast
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
    const t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const words = (runs, px, back = false) => { // runs: [[text, weight, colour], ...]
    const S = 2, fs = runs.map(([s, w]) => `${w} ${px * S}px ${FONT}`), c0 = document.createElement('canvas').getContext('2d');
    const ws = runs.map(([s], i) => { c0.font = fs[i]; return c0.measureText(s).width; });
    const padX = px * 0.6 * S, cw = Math.ceil(ws.reduce((a, b) => a + b, 0) + padX * 2), ch = Math.ceil(px * S * 1.9);
    const m = new THREE.Mesh(unit, keep(new THREE.MeshBasicMaterial({ map: tex(cw, ch, (g, w, h) => {
      if (back) { g.save(); g.filter = `blur(${px * 0.35 * S}px)`; g.fillStyle = 'rgba(10, 11, 30, 0.72)'; g.beginPath(); g.roundRect(px * 0.4 * S, px * 0.35 * S, w - px * 0.8 * S, h - px * 0.7 * S, px * 0.6 * S); g.fill(); g.restore(); }
      g.textBaseline = 'middle'; g.shadowColor = 'rgba(8, 9, 24, 0.9)'; g.shadowBlur = px * 0.5 * S; let x = padX;
      runs.forEach(([s, wt, colr], i) => { g.font = fs[i]; g.fillStyle = colr; g.fillText(s, x, h / 2 + px * 0.06 * S); g.fillText(s, x, h / 2 + px * 0.06 * S); x += ws[i]; });
    }), transparent: true, depthTest: false, depthWrite: false })));
    m.frustumCulled = false; m.renderOrder = 6; over.add(m); m.userData = { w: cw / S, h: ch / S, pad: padX / S }; return m; };
  const label = ([a, b], px = LINE_PX) => words([[a, 600, PAPER], [b, 400, SECOND]], px, true);
  const TXT = {
    title: words([[WORDS.title, 600, PAPER]], 44),
    // the community line wraps after 'the' so it fits 720 wide at this size
    folk: words([[WORDS.folk.slice(0, 19), 400, SECOND]], LINE_PX), folk2: words([[WORDS.folk.slice(20), 400, SECOND]], LINE_PX),
    ramayana: words([[WORDS.ramayana[0], 600, PAPER], [WORDS.ramayana[1], 400, PAPER]], LINE_PX),
    mul: label(WORDS.mul), bena: label(WORDS.bena), dowari: label(WORDS.dowari), pails: label(WORDS.pails), khol: label(WORDS.khol),
  };
  // small marks before the troupe labels, in each role's own light
  const dot = (rgb, r) => { const m = new THREE.Mesh(unit, keep(new THREE.MeshBasicMaterial({ map: tex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    const c = `${Math.round(rgb[0] * 255)}, ${Math.round(rgb[1] * 255)}, ${Math.round(rgb[2] * 255)}`; gr.addColorStop(0, `rgba(255,255,255,1)`); gr.addColorStop(0.22, `rgba(${c},1)`); gr.addColorStop(0.5, `rgba(${c},0.35)`); gr.addColorStop(1, `rgba(${c},0)`);
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }), transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending })));
    m.frustumCulled = false; m.renderOrder = 7; over.add(m); m.userData.r = r; return m; };
  const DOTS = { mul: dot(AMBER, 15), bena: null, dowari: dot(SILVER, 11), pails: dot(AMBER.map((v) => v * 0.7), 11), khol: dot(KHOL, 13) };

  const tmp = new THREE.Vector3();

  // the camera, by time: high and slow over the field; down into the circle to the Mul; back up for the troupe
  const poseField = (t, L) => { const k = sstep(t / 9); return { hr: lerp(17, 14.2, k) * L.fieldK, hy: lerp(17.5, 13.6, k) * L.fieldK, look: [0, 0, 0] }; };
  const poseTroupe = (t, L) => { const k = sstep((t - 16) / 9); return { hr: lerp(6.4, 5.8, k) * L.troupeK, hy: lerp(3.9, 3.5, k) * L.troupeK, look: [0.12, 0.7, 0] }; };
  const poseMul = { hr: 4.0, hy: 2.3, look: [0, 1.0, 0] };
  const mixPose = (a, b, k) => ({ hr: lerp(a.hr, b.hr, k), hy: lerp(a.hy, b.hy, k), look: a.look.map((v, i) => lerp(v, b.look[i], k)) });
  const pose = (t, L) => {
    if (t < T.dolly[0]) return poseField(t, L);
    if (t < 14.4) return mixPose(poseField(T.dolly[0], L), poseMul, s5((t - T.dolly[0]) / (T.dolly[1] - T.dolly[0])));
    return mixPose(poseMul, poseTroupe(t, L), s5((t - 14.4) / 1.6));
  };

  // where the Mul is, and how bright
  const mulPos = (t) => { const k = s5((t - 14.6) / 1.4), p = MUL_HOME.map((v, i) => lerp(v, MUL_TROUPE[i], k));
    // in the troupe the Mul leans toward the Dowari as it calls
    let lean = 0; for (const c of CALLS) if (c.mul) lean += Math.exp(-Math.pow((t - c.t - 0.08) / 0.28, 2));
    p[0] += lean * 0.25; p[1] += 0.06 * Math.sin(t * 1.7) + lean * 0.18; return p; };
  const dowPos = (t) => { const p = DOW_POS.slice(); let hop = 0; for (const c of CALLS) if (!c.mul) hop += Math.max(0, Math.sin(clamp((t - c.t + 0.05) / 0.5) * Math.PI));
    // the comic answer: a quick double skip after the Mul has moved
    p[1] += 0.32 * hop * Math.abs(Math.sin(clamp(hop, 0, 1) * Math.PI)); p[2] += 0.12 * Math.sin(t * 2.3); p[0] -= hop * 0.12; return p; };
  const arcPoint = (A, B, u, comic) => { const hgt = comic ? 0.9 * Math.abs(Math.sin(u * Math.PI * 2)) : 1.5 * 4 * u * (1 - u);
    return [lerp(A[0], B[0], u), lerp(A[1], B[1], u) + hgt, lerp(A[2], B[2], u)]; };

  function render(time, w, h) {
    if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false); renderer.setViewport(0, 0, w, h);
    const t = reduced ? T.still : clamp(time, 0, meta.seconds), port = h >= w, L = port ? LAY.port : LAY.land, k = w / L.W;
    renderer.clear();

    // ---- camera
    const P = pose(t, L), a = orbit(t);
    cam.fov = L.fov; cam.aspect = w / h; cam.position.set(Math.cos(a) * P.hr, P.hy, Math.sin(a) * P.hr); cam.lookAt(...P.look); cam.updateProjectionMatrix();
    const sk = s5((t - 14.4) / 1.6), shx = lerp(L.shift[0], L.shift3[0], sk), shy = lerp(L.shift[1], L.shift3[1], sk);
    cam.projectionMatrix.elements[8] = -shx; cam.projectionMatrix.elements[9] = -shy; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    cam.updateMatrixWorld();
    pU.uPx.value = h / (2 * Math.tan((L.fov * Math.PI) / 360)); FADE.value.set(h, port ? 1 : 0);
    skyU.uRes.value.set(w, h);

    // ---- the lights
    let n = 0; const put = (p, c, s, hl, b = 1) => { pos[n * 3] = p[0]; pos[n * 3 + 1] = p[1]; pos[n * 3 + 2] = p[2]; col[n * 3] = c[0] * b; col[n * 3 + 1] = c[1] * b; col[n * 3 + 2] = c[2] * b; siz[n] = s; hal[n] = hl; n++; };
    // lamps catch one after another round the ring as the night begins
    const lampTh = (i) => (i / N_LAMP) * Math.PI * 2;
    let lampSum = 0;
    for (let i = 0; i < N_LAMP; i++) { const [p1, p2, s] = lampPh[i], on = sstep((t + 0.75 - i * 0.04) / 0.3), fl = 0.86 + 0.14 * Math.sin(t * 7.1 * s + p1) * Math.sin(t * 3.3 + p2);
      lampSum += on; put([Math.cos(lampTh(i)) * R_LAMP, 0.32, Math.sin(lampTh(i)) * R_LAMP], AMBER, 1.15, 0.9, on * fl * 1.25); }
    gU.uLamp.value = lampSum / N_LAMP;
    // the audience gathers from the dark and settles round the lamps
    for (const p of aud) { const g = s5((t - p.delay) / 2.4), r = p.r + p.from * (1 - g), tw = 0.75 + 0.25 * Math.sin(t * p.sp + p.ph);
      put([Math.cos(p.a) * r, p.y, Math.sin(p.a) * r], p.c, 0.32, 0.5, g * p.b * tw); }
    // embers rising from the lamps
    for (const e of emb) { const u = ((t / e.per + e.ph) % 1 + 1) % 1, th = lampTh(e.lamp), b = Math.sin(u * Math.PI) * sstep((t - 1) / 1.5);
      put([Math.cos(th) * R_LAMP + e.dx * (1 + u * 2), 0.4 + u * e.h, Math.sin(th) * R_LAMP + e.dz * (1 + u * 2) + Math.sin(u * 6 + e.ph * 6) * 0.15], AMBER, 0.12, 0.3, b * 0.8); }
    // the Mul
    const M = mulPos(t);
    const mulB = (t < T.dolly[0] ? 0.55 + 0.12 * Math.sin(t * 2.1) : 0.55 + 0.75 * sstep((t - 9.1) / 0.9)) * sstep(t / 1.5);
    let mulFlare = 0; for (const c of CALLS) if (!c.mul) mulFlare += Math.exp(-Math.pow((t - c.t - ARC_DUR) / 0.22, 2));
    for (const c of CALLS) if (c.mul) mulFlare += 0.6 * Math.exp(-Math.pow((t - c.t) / 0.2, 2));
    put(M, AMBER, t < T.dolly[0] ? 0.75 : 0.95, 1.3, mulB + mulFlare * 0.6);
    // the Dowari: smaller, cooler, arrives after the Mul has made the space its own
    const D = dowPos(t); let dowFlare = 0; for (const c of CALLS) if (c.mul) dowFlare += Math.exp(-Math.pow((t - c.t - ARC_DUR) / 0.22, 2));
    put(D, SILVER, 0.7, 1.1, sstep((t - T.dowari) / 0.6) * (0.85 + dowFlare * 0.8));
    // the Pails: in the field they dance round the Mul; for the troupe they stand in a soft row behind it and echo each call
    const rowA0 = orbit(20) + Math.PI - 0.7, rowA1 = orbit(20) + Math.PI + 0.7;
    for (let i = 0; i < N_PAIL; i++) { const dp = dancePh[i], ang = dp.a + t * 0.45, rr = 2.3 + 0.25 * Math.sin(t * 1.9 + dp.b);
      const dance = [Math.cos(ang) * rr, 0.55 + 0.12 * Math.abs(Math.sin(t * 2.4 + dp.b)), Math.sin(ang) * rr];
      const ra = lerp(rowA0, rowA1, i / (N_PAIL - 1)), row = [Math.cos(ra) * 3.0, 0.5, Math.sin(ra) * 3.0];
      const toRow = s5((t - 14.6) / 1.4), p = dance.map((v, j) => lerp(v, row[j], toRow));
      const fieldB = (t < T.dolly[0] ? 0.55 : 0.55 * (1 - sstep((t - 9.2) / 0.8))) * sstep((t - 0.5) / 1.5);
      let echo = 0; for (const c of CALLS) if (c.mul && c.t + ARC_DUR > T.pails + 0.4) echo += Math.exp(-Math.pow((t - c.t - ARC_DUR - 0.2 - i * 0.05) / 0.2, 2));
      const troupeB = sstep((t - T.pails) / 0.7) * (0.6 + 0.9 * echo);
      p[1] += 0.12 * echo; put(p, t < 14 ? INKW.map((v, j) => lerp(v, AMBER[j], 0.5)) : AMBER, 0.5, 1.0, t < 14 ? fieldB : troupeB); }
    // the drummers, at the edge of the circle, in soft rose
    const drumA = [orbit(20) + Math.PI + 0.62, orbit(20) + Math.PI - 0.62], drum = drumA.map((q) => [Math.cos(q) * 4.3, 0.42, Math.sin(q) * 4.3]);
    drum.forEach((p, j) => { let hit = 0; for (const b of BEATS) if (b.d === j) hit += Math.exp(-Math.pow((t - b.t) / 0.12, 2)); put(p, KHOL, 0.5, 0.9, sstep((t - T.drums) / 0.5) * (0.6 + hit * 0.8)); });
    // the arcs of call and response
    const live = CALLS.filter((c) => t >= c.t && t < c.t + ARC_DUR + 0.5).slice(-2);
    for (let s = 0; s < 2; s++) { const c = live[s];
      for (let j = 0; j < ARC_PTS; j++) {
        if (!c) { put([0, -5, 0], AMBER, 0, 0, 0); continue; }
        const head = s5((t - c.t) / ARC_DUR), fade = 1 - clamp((t - c.t - ARC_DUR) / 0.5), u = head - (j / ARC_PTS) * 0.5;
        if (u < 0) { put([0, -5, 0], AMBER, 0, 0, 0); continue; }
        const A = c.mul ? M : D, B = c.mul ? D : M, f = 1 - j / ARC_PTS;
        put(arcPoint(A, B, u, !c.mul), c.mul ? AMBER : SILVER, 0.07 + 0.13 * f * f, 0.9, fade * Math.pow(f, 1.4) * 0.75); } }
    aPos.needsUpdate = aCol.needsUpdate = aSiz.needsUpdate = aHal.needsUpdate = true;
    // performers' light on the floor and the khol pulses
    gU.uMul.value.set(M[0], M[2], mulB * (t < T.dolly[0] ? 0.4 : 1), 0); gU.uDow.value.set(D[0], D[2], sstep((t - T.dowari) / 0.6), 0);
    const recent = BEATS.filter((b) => t >= b.t).slice(-8);
    for (let i = 0; i < 8; i++) { const b = recent[i]; if (!b) { gU.uRings.value[i].set(0, 0, 0, 0); continue; }
      const age = t - b.t, p = drum[b.d]; gU.uRings.value[i].set(p[0], p[2], age * 2.6, Math.exp(-age / 1.3) * sstep(age / 0.08)); }

    // ---- the close view
    const iIn = s5((t - T.irisIn[0]) / (T.irisIn[1] - T.irisIn[0])), iOut = s5((t - T.irisOut[0]) / (T.irisOut[1] - T.irisOut[0]));
    const diag = Math.hypot(w, h) + 100, ir = diag * iIn * (1 - iOut);
    tmp.set(...M).project(cam); const mx = (tmp.x * 0.5 + 0.5) * w, my = (0.5 - tmp.y * 0.5) * h;
    const full = ir >= diag - 1;
    if (!full) renderer.render(world, cam);
    const showClose = ir > 1;
    close.visible = showClose;
    if (showClose) {
      const A = L.str.A, B = L.str.B, Ls = Math.hypot(B[0] - A[0], B[1] - A[1]), tt = [(B[0] - A[0]) / Ls, (B[1] - A[1]) / Ls], nn = [-tt[1], tt[0]];
      cU.uRes.value.set(w, h); cU.uK.value = k; cU.uIris.value.set(mx, my, ir);
      cU.uA.value.set(...A); cU.uB.value.set(...B); cU.uT.value = t;
      // the bow: enters sliding along itself, crosses the string, then long strokes down and up; lifts at the end
      const bowLen = port ? 400 : 520, sb = 0.2, stroke = 2.0;
      const enter = s5((t - T.bowIn) / 0.9), ph = Math.max(0, t - T.bowIn - 0.9);
      const off = lerp(-(bowLen * 0.5 + 260), 0, enter) + (port ? 80 : 150) * Math.sin((ph / stroke) * Math.PI * 2 * 0.5 + 0) * enter;
      const lift = sstep((t - T.bowOff) / 0.5), bowA = sstep((t - T.bowIn + 0.2) / 0.4) * (1 - lift);
      // the string: rises once the bow bites, holds with the stroke, sags a touch at each turn, rings down after the bow lifts
      const bite = clamp((t - T.bowIn - 0.55) / 0.01), grow = 1 - Math.exp(-Math.max(0, t - T.bowIn - 0.55) / 0.45);
      const speed = Math.abs(Math.cos((ph / stroke) * Math.PI * 2 * 0.5));
      const ringDown = Math.exp(-Math.max(0, t - T.bowOff - 0.2) / 1.4);
      const E = L.str.amp * bite * grow * (0.82 + 0.18 * speed) * ringDown;
      const W = (t - T.bowIn) * Math.PI * 2 * 2.3;
      cU.uE.value = E; cU.uW.value = W; cU.uRest.value = 1;
      const dispJ = (s) => E * (Math.sin(Math.PI * s) * Math.cos(W) + 0.22 * Math.sin(2 * Math.PI * s) * Math.cos(2 * W + 1) + 0.12 * Math.sin(3 * Math.PI * s) * Math.cos(3 * W + 2.1));
      const cpD = dispJ(sb), cx = A[0] + tt[0] * sb * Ls + nn[0] * cpD, cy = A[1] + tt[1] * sb * Ls + nn[1] * cpD;
      const ang = Math.atan2(nn[1], nn[0]) + 0.28; cU.uBowC.value.set(cx, cy); cU.uBowD.value.set(Math.cos(ang), Math.sin(ang)); cU.uBow.value.set(off, bowLen, bowA);
      bok.forEach((b, i) => cU.uBok.value[i].set((b.x * L.W + b.sp * t) * k, (b.y * (port ? 0.62 : 1) * L.H + 40) * k, b.r * (port ? 0.8 : 1) * k, b.i));
    }

    // ---- words
    const op = (key) => win(t, SHOW[key][0], SHOW[key][1]);
    let anyText = 0;
    const place = (m, x, y, a, align) => { m.visible = a > 0.001; m.material.opacity = a; anyText = Math.max(anyText, a);
      const ww = m.userData.w * k, hh = m.userData.h * k; m.scale.set(ww, hh, 1); const dx = align === 'c' ? 0 : ww / 2 - m.userData.pad * k; m.position.set(x * k + dx, -y * k, 0); };
    const tx = L.text.x, al = L.text.align, rise = (key) => 10 * (1 - s5((t - SHOW[key][0]) / 0.7));
    place(TXT.title, tx, L.text.y[0] + rise('title'), op('title'), al);
    place(TXT.folk, tx, L.text.y[1] + rise('folk'), op('folk'), al);
    place(TXT.folk2, tx, L.text.y[2] + rise('folk'), op('folk'), al);
    place(TXT.ramayana, tx, L.text.y[3] + rise('ramayana'), op('ramayana'), al);
    // labels: the troupe labels take a small mark of their light; in portrait they sit centred, in landscape left
    const labs = [['mul', 0], ['bena', 1], ['dowari', 0], ['pails', 1], ['khol', 2]];
    for (const [key, row] of labs) { const m = TXT[key], a = op(key), y = L.lab.y[row] + rise(key), dm = DOTS[key];
      const markW = dm ? 30 : 0; let x0;
      if (al === 'c') { const ww = m.userData.w - 2 * m.userData.pad + markW; x0 = 360 - ww / 2 + markW; place(m, x0, y, a, 'l'); }
      else { x0 = tx + markW; place(m, x0, y, a, 'l'); }
      if (dm) { dm.visible = a > 0.001; dm.material.opacity = a; const r = dm.userData.r * 2.2 * k; dm.scale.set(r, r, 1); dm.position.set((x0 - 18) * k, -y * k, 0); } }
    scrimU.uRes.value.set(w, h); scrimU.uPort.value = port ? 1 : 0; scrimU.uA.value = anyText;
    ortho.left = 0; ortho.right = w; ortho.top = 0; ortho.bottom = -h; ortho.updateProjectionMatrix();
    renderer.render(over, ortho);
  }
  function dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
