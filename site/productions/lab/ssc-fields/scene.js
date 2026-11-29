// The river people: card 2 of the Seven Sisters Conservatoire folk heritage film. First light over the plain of the
// Brahmaputra, seen from high and drifting: a silver river with braided channels and sandbars, rows of paddy on both
// banks, and small warm lights in the fields (people, as lights only). Pale green threads (the songs) pass from one
// light to another, across the rows and over the river, like a melody line. From 10 s the camera comes down to one tilled
// field and the light turns warm: the threads gather into a straight line of lights that travels along the rows, seeds
// fall from it into the furrows as sparks, and young shoots rise behind it.
// The two halves differ by the colour of the light, not by brightness: a cool first light, then a warm one.
// A lab scene component (see ../harness.js for the contract). render(t) is a pure function of t: every position is
// computed from t, and all randomness is seeded once in create. Apache-2.0. By c.productions.
export const meta = {
  id: 'ssc-fields',
  title: 'Oi Nitom: songs across the fields',
  beat: 'At first light on the Brahmaputra plain, songs pass as threads from one light to another across the fields; then they gather into one line that moves along the rows, sowing the first Ahu paddy as it goes.',
  seconds: 20,
  sources: [
    { claim: 'Oi Nitom: the most popular form of Mising folk song, sung by Mising youths when working or moving about the fields; largest populations in Dhemaji, Lakhimpur and Majuli', url: 'https://en.wikipedia.org/wiki/Mising_people', title: 'Mising people', publisher: 'Wikipedia' },
    { claim: 'Oi Nitom are songs of love; Kaban laments; Ko-ni-nam lullabies; danced to at Ali Aye Ligang', url: 'https://en.wikipedia.org/wiki/Oi_Nitom', title: 'Oi Nitom', publisher: 'Wikipedia' },
    { claim: 'Ali A:yé Lígang marks the beginning of Ahu paddy cultivation, from the first Wednesday of Gimur Polo, in February', url: 'https://en.wikipedia.org/wiki/Ali_A:y%C3%A9_L%C3%ADgang', title: 'Ali A:yé Lígang', publisher: 'Wikipedia' },
  ],
};

// ---- the story's words and times, in one place ----
const WORDS = {
  title1: { text: 'Mising community', at: 0.6, out: 9.7 },
  sub1: { text: 'along the Brahmaputra: Dhemaji · Lakhimpur · Majuli', port: ['along the Brahmaputra:', 'Dhemaji · Lakhimpur · Majuli'], at: 1.5, out: 9.7 },
  songs: { text: 'Oi Nitom: love songs', at: 6.0, out: 9.7 },
  month: { text: 'each February', at: 14.4, out: 99 },
  title2: { text: 'Ali-Aye-Ligang', at: 13.0, out: 99 },
  sub2: { text: 'the first sowing of Ahu paddy', at: 13.8, out: 99 },
};
// layouts in pixels (720 x 1280 and 1280 x 720); nothing in the top 8%, nothing in the bottom 26%
const LAY = {
  port: { W: 720, H: 1280, align: 'c', x: 360, title: 158, sub: [206, 240], songs: 306, title2: 158, sub2: 206, month: 268 },
  land: { W: 1280, H: 720, align: 'l', x: 64, title: 100, sub: [146], songs: 204, title2: 100, sub2: 146, month: 202 },
};
const PAPER = '#f3ead8', SECOND = '#c4cad8', FONT_NAME = 'SSC Inter';
const STILL_T = 18.2, SEG2 = 10.0, MOVE0 = 13.0, END = 20;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const s5 = (x) => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k;
function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ---- the river: centre line and width along z (the same formulas are in the ground shader) ----
const riverX = (z) => -20 + 0.45 * -z + 20 * Math.sin(z * 0.011);
const riverW = (z) => 36 + 8 * Math.sin(z * 0.017 + 1.0);
// ---- the sowing field (seen close from 10 s): rows along x, N furrows across z ----
const FIELD = { x0: -58, x1: -33, z0: -61, N: 12, sp: 1.0 };
FIELD.z1 = FIELD.z0 + FIELD.N * FIELD.sp;
const LINE_X0 = FIELD.x0 + 1.6, LINE_V = (FIELD.x1 - 2.2 - LINE_X0) / (END - MOVE0);
const lineX = (t) => LINE_X0 + LINE_V * Math.max(0, t - MOVE0);
const furrowZ = (j) => FIELD.z0 + (j + 0.5) * FIELD.sp;

// ---- cameras: [time, x, y, z, tx, ty, tz] keys per orientation ----
const CAM = {
  port: { fov: 54, keys: [[0, -74, 9, 22, -20, -1.2, -66], [9.4, -72, 8.8, 17, -18, -1.4, -71], [12.8, -81, 9.5, -40, -49, -2.5, -57.5], [END, -72, 9, -42, -38, -2.5, -59]] },
  land: { fov: 38, keys: [[0, -76, 7, 24, -26, 0.2, -66], [9.4, -74, 6.9, 19, -24, 0.1, -71], [12.8, -70, 11, -31, -49, -3, -60], [END, -65, 10.5, -32, -45, -3, -61]] },
};
const camAt = (o, t) => {
  const k = CAM[o].keys; let i = 0; while (i < k.length - 2 && t > k[i + 1][0]) i++;
  const a = k[i], b = k[i + 1], u = clamp((t - a[0]) / (b[0] - a[0])), e = i === 1 ? s5(u) : u; // the drifts are linear, the descent eased
  return a.slice(1).map((v, j) => lerp(v, b[j + 1], e));
};

const GL_COMMON = `
uniform vec3 uSun; uniform float uWarm, uT;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
vec3 skyCol(vec3 d){
  float h = d.y;
  vec3 hz = mix(vec3(0.12, 0.21, 0.26), vec3(0.34, 0.22, 0.14), uWarm);
  vec3 mid = mix(vec3(0.075, 0.13, 0.155), vec3(0.15, 0.115, 0.115), uWarm);
  vec3 top = mix(vec3(0.03, 0.055, 0.085), vec3(0.05, 0.05, 0.075), uWarm);
  vec3 c = mix(hz, mid, smoothstep(-0.01, 0.12, h)); c = mix(c, top, smoothstep(0.08, 0.55, h));
  float s = max(dot(normalize(vec3(d.x, max(h, 0.0), d.z)), uSun), 0.0);
  vec3 glow = mix(vec3(0.95, 0.62, 0.50), vec3(1.0, 0.64, 0.32), uWarm);
  float low = exp(-max(h, 0.0) * 14.0);
  c += glow * (pow(s, 4.0) * 0.16 * low + pow(s, 3.0) * 0.06 + pow(s, 30.0) * 0.40 * low);
  c += glow * 0.10 * exp(-abs(h) * 90.0) * (0.4 + 0.6 * pow(s, 2.0)); // a thin bright line along the horizon
  return c;
}
float riverX(float z){ return -20.0 + 0.45 * -z + 20.0 * sin(z * 0.011); }
float riverW(float z){ return 36.0 + 8.0 * sin(z * 0.017 + 1.0); }
`;

export async function create({ canvas, THREE, reduced }) {
  const rnd = prng(20260229);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0f1d1f, 1);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(50, 9 / 16, 0.1, 3200);
  scene.add(camera);
  const trash = [], keep = (x) => { trash.push(x); return x; };

  // Inter, from the studio's font folder; falls back to system sans if it cannot load
  let FONT = 'system-ui, sans-serif';
  try {
    await Promise.all([400, 600].map(async (w) => { const f = new FontFace(FONT_NAME, `url(${new URL(`../newsreel-desk/fonts/inter-latin-${w}.woff2`, import.meta.url)}) format("woff2")`, { weight: String(w) }); await f.load(); document.fonts.add(f); }));
    FONT = `"${FONT_NAME}", system-ui, sans-serif`;
  } catch (e) { /* system sans */ }

  const uni = { uSun: { value: new THREE.Vector3(0.4, -0.02, -1).normalize() }, uWarm: { value: 0 }, uT: { value: 0 },
    uField: { value: new THREE.Vector4(FIELD.x0, FIELD.x1, FIELD.z0, FIELD.z1) }, uLineX: { value: LINE_X0 }, uSow: { value: 0 }, uFieldOn: { value: 0 } };

  // ---- sky dome ----
  const sky = new THREE.Mesh(keep(new THREE.SphereGeometry(2800, 32, 16)), keep(new THREE.ShaderMaterial({ uniforms: uni, side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `precision highp float; ${GL_COMMON} varying vec3 vD;
      void main(){ vec3 c = skyCol(normalize(vD)); c += (hash(gl_FragCoord.xy) - 0.5) * 2.0 / 255.0; gl_FragColor = vec4(c, 1.0); }` })));
  sky.renderOrder = -2; sky.frustumCulled = false; scene.add(sky);

  // ---- the plain: river, sandbars, rows of paddy, groves, and the sowing field ----
  const groundGeo = keep(new THREE.PlaneGeometry(5200, 5200)); groundGeo.rotateX(-Math.PI / 2);
  const ground = new THREE.Mesh(groundGeo, keep(new THREE.ShaderMaterial({ uniforms: uni,
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `precision highp float; ${GL_COMMON}
      uniform vec4 uField; uniform float uLineX, uSow, uFieldOn; varying vec3 vW;
      void main(){
        vec2 p = vW.xz; float z = p.y;
        vec3 V = vW - cameraPosition; float dist = length(V); vec3 vd = V / dist;
        vec3 light = mix(vec3(0.70, 0.86, 0.90), vec3(1.10, 0.84, 0.60), uWarm);
        vec3 base = vec3(0.059, 0.114, 0.122);
        // river band and braided channels
        float w = riverW(z), u = (p.x - riverX(z)) / w, aw = fwidth(u) * 1.2;
        float edgeN = (vn(p * 0.05) - 0.5) * 0.05;
        float band = smoothstep(0.5 + aw, 0.5 - aw, abs(u + edgeN));
        float wat = 0.0;
        for (int k = 0; k < 4; k++) { float fk = float(k);
          float off = 0.28 * sin(z * 0.019 + fk * 2.3) + 0.09 * sin(z * 0.051 + fk * 1.3);
          float wd = (k == 0 ? 0.16 : 0.055 + 0.035 * sin(z * 0.03 + fk)) + (vn(p * 0.08 + fk * 7.0) - 0.5) * 0.07;
          wat = max(wat, smoothstep(wd + aw * 1.5, wd - aw * 1.5, abs(u - off))); }
        wat = max(wat, smoothstep(0.43, 0.47, abs(u + edgeN))) * band; // the main banks are wetted too
        // fields
        vec2 q = p + vec2(3.0 * sin(z * 0.045), 3.0 * sin(p.x * 0.04));
        vec2 cs = vec2(13.0, 8.0), id = floor(q / cs), f = fract(q / cs);
        float cut = 0.3 + 0.4 * hash(id + 9.3); // most plots are split once, so the grid is not a chequerboard
        if (hash(id + 5.1) < 0.65) { float sx = step(cut, f.x); id += vec2(sx * 0.5, 0.0); f.x = sx > 0.5 ? (f.x - cut) / (1.0 - cut) : f.x / cut; }
        float h1 = hash(id), ori = step(0.5, hash(id + 3.1)), rc = mix(q.x, q.y, ori) / 0.55;
        float fw = fwidth(rc), rows = mix(0.5 + 0.5 * cos(rc * 6.2831), 0.5, smoothstep(0.25, 0.6, fw));
        vec3 green = vec3(0.56, 0.81, 0.48);
        vec3 land = mix(base, green, 0.08 + 0.12 * hash(id + 1.7)) * (0.86 + 0.26 * rows);
        if (h1 < 0.06) { vec3 r = reflect(vd, vec3(0.0, 1.0, 0.0)); land = mix(base, skyCol(normalize(vec3(r.x, 0.03, r.z))), 0.35) * (0.95 + 0.1 * rows); } // flooded paddy, holding the horizon
        else if (h1 < 0.14) land = vec3(0.16, 0.15, 0.12) * (0.9 + 0.2 * rows); // bare earth
        vec2 e = min(f, 1.0 - f) * cs; float bw = 0.22 + fwidth(q.x) * 0.8;
        float bund = 1.0 - smoothstep(bw * 0.5, bw, min(e.x, e.y));
        land = mix(land, vec3(0.15, 0.19, 0.16), bund * 0.6);
        // the bank: a strip of sand and grass
        float shore = smoothstep(0.62, 0.52, abs(u));
        land = mix(land, mix(vec3(0.13, 0.135, 0.12), base, vn(p * 0.3)), shore);
        // the sowing field: tilled earth, furrows, and green where the line has passed
        vec2 fin = step(uField.xz, p) * step(p, uField.yw);
        if (fin.x * fin.y > 0.5 && uFieldOn > 0.0) {
          float v = (z - uField.z) / ${FIELD.sp.toFixed(2)}, fr = fract(v), groove = smoothstep(0.32, 0.0, abs(fr - 0.5));
          vec3 soil = vec3(0.15, 0.11, 0.08) * (1.0 - 0.45 * groove) * (0.9 + 0.2 * vn(p * 2.0));
          float behind = smoothstep(0.0, 6.0, uLineX - p.x) * uSow;
          soil = mix(soil, vec3(0.18, 0.30, 0.13), behind * 0.45 * (1.0 - groove * 0.5));
          float rim = min(min(p.x - uField.x, uField.y - p.x), min(z - uField.z, uField.w - z));
          soil = mix(vec3(0.18, 0.21, 0.17), soil, smoothstep(0.15, 0.4, rim));
          land = mix(land, soil, uFieldOn);
        }
        vec3 col = land * light;
        // sandbars and water
        vec3 sand = vec3(0.70, 0.67, 0.60) * (0.20 + 0.05 * vn(p * vec2(0.4, 0.1))) * light;
        vec2 g2 = vec2(vn(p * vec2(0.5, 0.25) + vec2(uT * 0.25, 0.0)) - 0.5, vn(p * vec2(0.25, 0.5) + vec2(5.0, -uT * 0.2)) - 0.5) * 0.14;
        vec3 N = normalize(vec3(g2.x, 1.0, g2.y)), r = reflect(vd, N);
        vec3 silver = vec3(0.79, 0.83, 0.85);
        vec3 water = mix(silver * 0.30 * light, skyCol(r) * 1.25, 0.6);
        float fres = pow(1.0 - max(-vd.y, 0.0), 4.0);
        water += silver * fres * 0.28;
        float gl = pow(max(dot(r, uSun), 0.0), 90.0);
        float sp = step(0.86, hash(floor(p * vec2(1.6, 0.8) + vec2(floor(uT * 3.0), 0.0))));
        water += mix(vec3(0.95, 0.97, 1.0), vec3(1.0, 0.85, 0.6), uWarm) * gl * (0.5 + 1.6 * sp);
        col = mix(col, sand, band * (1.0 - wat));
        col = mix(col, water, wat);
        // haze into the horizon
        float hd = 1.0 - exp(-pow(dist * 0.0013, 1.6));
        col = mix(col, skyCol(normalize(vec3(vd.x, 0.004, vd.z))) * mix(0.75, 1.0, hd * hd), hd);
        col += (hash(gl_FragCoord.xy + 3.0) - 0.5) * 2.0 / 255.0;
        gl_FragColor = vec4(col, 1.0);
      }` })));
  ground.frustumCulled = false; scene.add(ground);

  // ---- people (lights only) and the song threads between them ----
  // The lights are placed where both cameras see them in the first half, inside the action box, off the river.
  const probe = new THREE.PerspectiveCamera(50, 1, 0.1, 3200), v3 = new THREE.Vector3();
  let BOX = { port: [0.06, 0.94, 0.48, 0.70], land: [0.08, 0.92, 0.5, 0.71] };
  const seeIn = (o, x, z) => { const c = camAt(o, 5); probe.fov = CAM[o].fov; probe.aspect = o === 'port' ? 720 / 1280 : 1280 / 720; probe.updateProjectionMatrix();
    probe.position.set(c[0], c[1], c[2]); probe.lookAt(c[3], c[4], c[5]); probe.updateMatrixWorld(); v3.set(x, 0.6, z).project(probe);
    const sx = (v3.x + 1) / 2, sy = (1 - v3.y) / 2, b = BOX[o]; return v3.z < 1 && sx > b[0] && sx < b[1] && sy > b[2] && sy < b[3]; };
  const people = [], offField = (x, z) => !(x > FIELD.x0 - 3 && x < FIELD.x1 + 3 && z > FIELD.z0 - 3 && z < FIELD.z1 + 3);
  const offRiver = (x, z) => Math.abs(x - riverX(z)) > riverW(z) / 2 + 4;
  // four lights close to the camera, whose threads cross the near rows large
  // placed by where they fall on the vertical frame at 5 s (the narrower view), then put on solid ground
  { const c = camAt('port', 5); probe.fov = CAM.port.fov; probe.aspect = 720 / 1280; probe.updateProjectionMatrix();
    probe.position.set(c[0], c[1], c[2]); probe.lookAt(c[3], c[4], c[5]); probe.updateMatrixWorld();
    for (const [sx, sy] of [[0.12, 0.625], [0.38, 0.56], [0.66, 0.615], [0.9, 0.57]]) {
      v3.set(sx * 2 - 1, 1 - sy * 2, 0.5).unproject(probe).sub(probe.position).normalize();
      const k = (0.6 - probe.position.y) / v3.y; let x = probe.position.x + v3.x * k; const z = probe.position.z + v3.z * k;
      const dr = x - riverX(z), half = riverW(z) / 2 + 4; if (Math.abs(dr) < half) x = riverX(z) + Math.sign(dr || 1) * half;
      people.push({ x, z, side: Math.sign(x - riverX(z)), ph: rnd() * 6.28, near: true }); } }
  const NEAR = people.length;
  BOX = { port: [0.04, 0.96, 0.405, 0.5], land: [0.04, 0.96, 0.405, 0.5] };
  for (let tries = 0; people.length < NEAR + 22 && tries < 40000; tries++) {
    const z = lerp(-250, 20, rnd()), side = rnd() < 0.5 ? -1 : 1, off = lerp(6, 70, rnd() ** 1.3), x = riverX(z) + side * (riverW(z) / 2 + off);
    if (!seeIn('port', x, z) || !seeIn('land', x, z)) continue;
    if (people.some((p) => Math.hypot(p.x - x, p.z - z) < 11)) continue;
    if (!offField(x, z)) continue;
    people.push({ x, z, side, ph: rnd() * 6.28 });
  }
  // three melody lines, each passing from light to light (nearest unvisited neighbour, allowed to cross the river)
  const used = new Set([...Array(NEAR).keys()]), chains = NEAR >= 2 ? [[...Array(NEAR).keys()]] : [];
  const starts = [...people.keys()].filter((i) => i >= NEAR).sort((a, b) => people[b].z - people[a].z);
  for (const s of starts) {
    if (chains.length >= 4) break; if (used.has(s)) continue;
    const ch = [s]; used.add(s);
    while (ch.length < 6) { const c = people[ch[ch.length - 1]]; let best = -1, bd = 1e9;
      people.forEach((p, i) => { if (used.has(i)) return; const d = Math.hypot(p.x - c.x, p.z - c.z) * (p.side !== c.side ? 0.6 : 1); if (d < bd && d < 110) { bd = d; best = i; } });
      if (best < 0) break; ch.push(best); used.add(best); }
    if (ch.length >= 3) chains.push(ch);
  }
  const SEG_DUR = 1.35, segs = []; let segPts = 0;
  chains.forEach((ch, c) => { const near = people[ch[0]].near, dur = near ? 2.2 : SEG_DUR; for (let k = 0; k < ch.length - 1; k++) { const a = people[ch[k]], b = people[ch[k + 1]], d = Math.hypot(b.x - a.x, b.z - a.z);
    const np = near ? 300 : 64; segs.push({ a: ch[k], b: ch[k + 1], t0: near ? 0.5 + k * 2.0 : 1.0 + (c - 1) * 0.75 + k * SEG_DUR, dur, d, near, np, bow: near ? 0.06 * d : (rnd() < 0.5 ? -1 : 1) * (0.12 + 0.1 * rnd()) * d, lift: near ? 0.5 + d * 0.035 : 0.6 + d * 0.03, ph: rnd() * 6.28, freq: 3 + Math.floor(rnd() * 3) }); segPts += np; } });
  // when the song first reaches each light
  const reached = people.map(() => 99); segs.forEach((s) => { reached[s.a] = Math.min(reached[s.a], s.t0); reached[s.b] = Math.min(reached[s.b], s.t0 + s.dur); });
  // the lights that gather into the line, nearest the field first, ordered by z so the paths do not cross much
  const NL = FIELD.N, gather = [...people.keys()].filter((i) => !people[i].near).sort((a, b) => Math.hypot(people[a].x - FIELD.x0, people[a].z - FIELD.z0) - Math.hypot(people[b].x - FIELD.x0, people[b].z - FIELD.z0)).slice(0, NL);
  const sortedG = [...gather].sort((a, b) => people[a].z - people[b].z), slotOf = new Map(sortedG.map((p, j) => [p, j]));
  // seeds along every furrow, released as the line passes
  const seeds = [];
  for (let j = 0; j < NL; j++) for (let x = LINE_X0 + 0.7; x < FIELD.x1 - 1.2; x += 0.55) {
    const xx = x + (rnd() - 0.5) * 0.2, tr = MOVE0 + (xx - LINE_X0) / LINE_V + rnd() * 0.15;
    seeds.push({ x: xx, z: furrowZ(j) + (rnd() - 0.5) * 0.12, tr, h: 0.42 + 0.3 * rnd(), lean: (rnd() - 0.5) * 0.5, leaf: rnd() < 0.5 ? -1 : 1 });
  }

  // one Points object for every light
  const TRAIL = 26, nPts = people.length + segPts + NL * TRAIL + seeds.length;
  const pPos = new Float32Array(nPts * 3), pCol = new Float32Array(nPts * 3), pSize = new Float32Array(nPts);
  const pGeo = keep(new THREE.BufferGeometry());
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3)); pGeo.setAttribute('aCol', new THREE.BufferAttribute(pCol, 3)); pGeo.setAttribute('aSize', new THREE.BufferAttribute(pSize, 1));
  const ptU = { uScale: { value: 1000 } };
  const points = new THREE.Points(pGeo, keep(new THREE.ShaderMaterial({ uniforms: ptU, transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec3 aCol; attribute float aSize; uniform float uScale; varying vec3 vC; varying float vK;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
        float s = aSize * uScale / -mv.z; vK = clamp(s / 2.5, 0.0, 1.0); vC = aCol * vK; gl_PointSize = clamp(s, 2.5, 90.0); }`,
    fragmentShader: `precision highp float; varying vec3 vC; varying float vK;
      void main(){ vec2 c = gl_PointCoord - 0.5; float r = length(c) * 2.0; if (r > 1.0) discard;
        float a = exp(-r * r * 9.0) * 0.75 + smoothstep(0.32, 0.14, r) * 0.55; gl_FragColor = vec4(vC * a, 1.0); }` })));
  points.frustumCulled = false; points.renderOrder = 2; scene.add(points);

  // shoots: two thin blades each, built per frame facing the camera
  const shPos = new Float32Array(seeds.length * 6 * 3), shCol = new Float32Array(seeds.length * 6 * 3);
  const shGeo = keep(new THREE.BufferGeometry());
  shGeo.setAttribute('position', new THREE.BufferAttribute(shPos, 3)); shGeo.setAttribute('color', new THREE.BufferAttribute(shCol, 3));
  const shoots = new THREE.Mesh(shGeo, keep(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })));
  shoots.frustumCulled = false; shoots.renderOrder = 1; scene.add(shoots);

  // ---- words: canvas textures on planes held in front of the camera ----
  const label = (lines, px, weight, color, backing = true) => {
    const S = 2, f = `${weight} ${px * S}px ${FONT}`, c0 = document.createElement('canvas').getContext('2d'); c0.font = f;
    const lh = px * 1.32, pad = px * 0.9, tw = Math.max(...lines.map((l) => c0.measureText(l).width)) / S;
    const cw = Math.ceil(tw + pad * 2), ch = Math.ceil(lh * lines.length + pad * 1.4);
    const c = document.createElement('canvas'); c.width = cw * S; c.height = ch * S; const g = c.getContext('2d');
    if (backing) { g.save(); g.filter = `blur(${pad * 0.5 * S}px)`; g.fillStyle = 'rgba(6, 12, 16, 0.74)'; g.beginPath(); g.roundRect(pad * 0.55 * S, pad * 0.5 * S, (cw - pad * 1.1) * S, (ch - pad) * S, pad * S); g.fill(); g.restore(); }
    g.font = f; g.fillStyle = color; g.textBaseline = 'middle';
    lines.forEach((l, i) => { const w = c0.measureText(l).width; g.fillText(l, (cw * S - w) / 2, (pad * 0.7 + lh * (i + 0.5) + px * 0.04) * S); });
    const tx = keep(new THREE.CanvasTexture(c)); tx.colorSpace = THREE.SRGBColorSpace; tx.minFilter = THREE.LinearFilter; tx.generateMipmaps = false;
    const m = new THREE.Mesh(keep(new THREE.PlaneGeometry(1, 1)), keep(new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false })));
    m.frustumCulled = false; m.renderOrder = 10; m.userData = { cw, ch, tw }; camera.add(m); return m;
  };
  const pill = (text, px, color) => {
    const S = 2, f = `600 ${px * S}px ${FONT}`, c0 = document.createElement('canvas').getContext('2d'); c0.font = f;
    const tw = c0.measureText(text).width / S, cw = Math.ceil(tw + px * 1.6), ch = Math.ceil(px * 1.9);
    const c = document.createElement('canvas'); c.width = cw * S; c.height = ch * S; const g = c.getContext('2d');
    g.fillStyle = 'rgba(8, 16, 18, 0.82)'; g.strokeStyle = 'rgba(255, 200, 87, 0.75)'; g.lineWidth = 2 * S; g.beginPath(); g.roundRect(S * 2, S * 2, (cw - 4) * S, (ch - 4) * S, (ch - 4) * S / 2); g.fill(); g.stroke();
    g.font = f; g.fillStyle = color; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillText(text, cw * S / 2, (ch / 2 + px * 0.04) * S);
    const tx = keep(new THREE.CanvasTexture(c)); tx.colorSpace = THREE.SRGBColorSpace; tx.minFilter = THREE.LinearFilter; tx.generateMipmaps = false;
    const m = new THREE.Mesh(keep(new THREE.PlaneGeometry(1, 1)), keep(new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false })));
    m.frustumCulled = false; m.renderOrder = 11; m.userData = { cw, ch, tw: cw, pill: true }; camera.add(m); return m;
  };
  const L = {
    port: { title1: label([WORDS.title1.text], 40, 600, PAPER), sub1: label(WORDS.sub1.port, 26, 400, SECOND), songs: label([WORDS.songs.text], 32, 600, PAPER),
      title2: label([WORDS.title2.text], 40, 600, PAPER), sub2: label([WORDS.sub2.text], 26, 400, SECOND), month: pill(WORDS.month.text, 26, PAPER) },
    land: { title1: label([WORDS.title1.text], 40, 600, PAPER), sub1: label([WORDS.sub1.text], 26, 400, SECOND), songs: label([WORDS.songs.text], 32, 600, PAPER),
      title2: label([WORDS.title2.text], 40, 600, PAPER), sub2: label([WORDS.sub2.text], 26, 400, SECOND), month: pill(WORDS.month.text, 26, PAPER) },
  };

  const AMBER = [1.0, 0.784, 0.341], THREAD = [0.725, 0.85, 0.66], SHOOT = [0.55, 0.86, 0.33], SPARK = [1.0, 0.9, 0.62];
  const setP = (i, x, y, z, c, k, size) => { pPos[i * 3] = x; pPos[i * 3 + 1] = y; pPos[i * 3 + 2] = z; pCol[i * 3] = c[0] * k; pCol[i * 3 + 1] = c[1] * k; pCol[i * 3 + 2] = c[2] * k; pSize[i] = size; };
  const right = new THREE.Vector3(), tmp = new THREE.Vector3();

  // where light j of the line is at time t
  const lineLight = (j, t) => [lineX(t) + 0.25 * Math.sin(j * 1.7 + t * 1.1), 0.85 + 0.1 * Math.sin(t * 4.0 - j * 0.55), furrowZ(j)];
  const trailAt = (j, s, t) => { const [x, y, z] = lineLight(j, t); return [x - 0.5 - s * 6.5, y + 0.28 * Math.sin(s * 8.0 - t * 3.0 + j) * s, z + 0.18 * Math.sin(s * 5.0 - t * 2.0 + j) * s]; };
  // a point on a song thread (segment g, u along it)
  const threadAt = (g, u, t) => { const a = people[g.a], b = people[g.b], dx = b.x - a.x, dz = b.z - a.z, d = g.d || 1, nx = -dz / d, nz = dx / d, env = Math.sin(Math.PI * u);
    const wig = g.near ? 0.3 : 0.5, lat = g.bow * env + 0.035 * wig * d * Math.sin(u * Math.PI * (g.near ? 2 : g.freq) + g.ph - t * 1.3) * env;
    return [a.x + dx * u + nx * lat, 0.6 + g.lift * env + (g.near ? 0.35 : 0.25) * Math.sin(u * Math.PI * (g.near ? 3 : 4) + g.ph - t * 1.6) * env, a.z + dz * u + nz * lat]; };

  function render(time, w, h) {
    if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false);
    renderer.setViewport(0, 0, w, h);
    const t = reduced ? STILL_T : clamp(time, 0, END), o = h >= w ? 'port' : 'land', lay = LAY[o];
    // camera
    const c = camAt(o, t); camera.fov = CAM[o].fov; camera.aspect = w / h; camera.updateProjectionMatrix();
    camera.position.set(c[0], c[1], c[2]); camera.lookAt(c[3], c[4], c[5]); camera.updateMatrixWorld();
    sky.position.copy(camera.position);
    // light: cool first light, then warm; the sun just under the horizon, rising a touch
    const warm = ss(9.6, 14.5, t); uni.uWarm.value = warm; uni.uT.value = t;
    uni.uSun.value.set(0.4 + 0.25 * warm, -0.03 + 0.05 * ss(0, END, t), -1).normalize();
    uni.uFieldOn.value = ss(8.5, 11.5, t); uni.uLineX.value = lineX(t); uni.uSow.value = ss(MOVE0, MOVE0 + 1.0, t);
    const tanH = Math.tan((camera.fov * Math.PI) / 360); ptU.uScale.value = h / (2 * tanH);

    // people
    const gK = (d0) => s5((t - d0) / 2.6);
    let n = 0;
    people.forEach((p, i) => {
      const lit = 0.55 + 0.45 * ss(reached[i] - 0.2, reached[i] + 0.3, t) + 0.9 * Math.exp(-(((t - reached[i] - 0.1) / 0.35) ** 2)), slot = slotOf.get(i);
      let x = p.x, y = 0.6 + 0.08 * Math.sin(t * 1.3 + p.ph), z = p.z, k = 1;
      if (slot !== undefined) { const kk = gK(10.0 + slot * 0.06), [lx, ly, lz] = lineLight(slot, t); x = lerp(p.x, lx, kk); z = lerp(p.z, lz, kk); y = lerp(y, ly, kk) + 9 * Math.sin(Math.PI * kk) * (1 - 0.5 * kk);
        setP(n++, x, y, z, AMBER, lerp(lit, 1.25, kk), lerp(p.near ? 1.0 : 2.6, 0.75, kk)); }
      else { k = p.near ? 1 - ss(9.4, 10.2, t) : 1 - 0.6 * ss(10, 12.5, t); setP(n++, x, y, z, AMBER, lit * k, p.near ? 1.0 : 2.6); }
    });
    const song = 1 + 0.4 * ss(5.8, 6.8, t) * (1 - ss(9, 10.5, t)); // the threads brighten as their name appears
    // threads: drawn light to light; from 10 s each becomes the trail of one light of the line
    segs.forEach((g, si) => {
      const head = clamp((t - g.t0) / g.dur), j = slotOf.has(g.b) ? slotOf.get(g.b) : si % NL;
      for (let q = 0; q < g.np; q++) {
        const u = q / (g.np - 1), vis = clamp((head - u) * 8 + 1) * (head > 0 ? 1 : 0);
        const pulse = 0.5 * Math.exp(-(((u - ((t * 0.32 + g.ph) % 1.4) + 0.2) / 0.08) ** 2));
        let [x, y, z] = threadAt(g, u, t);
        let k = song * (0.75 + pulse + 1.2 * Math.exp(-(((head - u) * 14) ** 2)) * (head < 1 ? 1 : 0)) * vis;
        const kk = g.near ? 0 : s5((t - 10.1 - 0.9 * u - (si % 4) * 0.12) / 2.4);
        if (g.near) k *= 1 - ss(9.4, 10.2, t); // the near song fades as the camera moves on, so it never sweeps into the caption band
        if (kk > 0) { const [tx, ty, tz] = trailAt(j, u, t); x = lerp(x, tx, kk); z = lerp(z, tz, kk); y = lerp(y, ty, kk) + 6 * Math.sin(Math.PI * kk) * (1 - u * 0.5);
          k = lerp(k, 0.62 * (1 - u) ** 1.3 * (si % NL === j || slotOf.has(g.b) ? 1 : 0.6), kk) * (head > 0 || kk > 0.02 ? 1 : 0); }
        setP(n++, x, y, z, THREAD, k * (g.near ? 0.8 : 1), lerp(g.near ? 0.32 : 0.9, 0.22, kk));
      }
    });
    // after the gathering, a short bright trail directly behind every light of the line (so each has its own song)
    for (let j = 0; j < NL; j++) for (let q = 0; q < TRAIL; q++) { const s = q / (TRAIL - 1), [x, y, z] = trailAt(j, s * 0.6, t);
      setP(n++, x, y, z, THREAD, 0.5 * (1 - s) ** 1.5 * ss(11.8, 13.2, t), 0.2); }
    // seeds: sparks falling from the line into the furrows
    let ns = 0; right.setFromMatrixColumn(camera.matrixWorld, 0);
    seeds.forEach((s) => {
      const fall = (t - s.tr) / 0.45;
      if (fall < 0 || t < MOVE0) { setP(n++, 0, -50, 0, SPARK, 0, 0); return; }
      const y = fall < 1 ? 0.85 * (1 - fall * fall) : 0.02, k = fall < 1 ? 1.1 : 1.6 * Math.exp(-(fall - 1) * 2.2);
      setP(n++, s.x, y, s.z, SPARK, k, fall < 1 ? 0.28 : 0.4);
      const g = s5((t - s.tr - 0.6) / 1.5); if (g <= 0) return;
      const hh = s.h * g, tipX = s.x + s.lean * hh * 0.4, wb = 0.035 + 0.02 * g;
      // stem
      const b0 = ns * 18; const put = (k, x, y, z, cc) => { shPos[b0 + k * 3] = x; shPos[b0 + k * 3 + 1] = y; shPos[b0 + k * 3 + 2] = z; shCol[b0 + k * 3] = cc[0]; shCol[b0 + k * 3 + 1] = cc[1]; shCol[b0 + k * 3 + 2] = cc[2]; };
      const dark = SHOOT.map((v) => v * 0.35), lt = SHOOT.map((v) => v * (0.7 + 0.3 * g));
      put(0, s.x - right.x * wb, 0, s.z - right.z * wb, dark); put(1, s.x + right.x * wb, 0, s.z + right.z * wb, dark); put(2, tipX, hh, s.z, lt);
      // leaf, leaning out
      const lx = s.x + right.x * s.leaf * hh * 0.55, lz = s.z + right.z * s.leaf * hh * 0.55;
      put(3, s.x - right.x * wb * 0.8, hh * 0.15, s.z - right.z * wb * 0.8, dark); put(4, s.x + right.x * wb * 0.8, hh * 0.15, s.z + right.z * wb * 0.8, dark); put(5, lx, hh * 0.75, lz, lt);
      ns++;
    });
    shGeo.setDrawRange(0, ns * 6); shGeo.attributes.position.needsUpdate = true; shGeo.attributes.color.needsUpdate = true; shoots.visible = ns > 0;
    pGeo.attributes.position.needsUpdate = true; pGeo.attributes.aCol.needsUpdate = true; pGeo.attributes.aSize.needsUpdate = true;

    // words, placed in pixels on a plane one unit in front of the camera
    const k1 = (2 * tanH) / h, place = (m, cx, cy, a) => { m.visible = a > 0.002; if (!m.visible) return; const ud = m.userData;
      const left = lay.align === 'l' ? cx - (ud.cw - ud.tw) / 2 + (ud.pill ? (ud.cw - ud.tw) / 2 : 0) : cx - ud.cw / 2, px = left + ud.cw / 2;
      m.position.set((px - w / 2) * k1, (h / 2 - cy) * k1, -1); m.scale.set(ud.cw * k1, ud.ch * k1, 1); m.material.opacity = a; };
    const fade = (wd) => ss(wd.at, wd.at + 0.6, t) * (1 - ss(wd.out - 0.5, wd.out, t));
    for (const oo of ['port', 'land']) for (const key in L[oo]) L[oo][key].visible = false;
    const S = L[o], sx = w / lay.W, sy = h / lay.H, X = lay.x * sx;
    place(S.title1, X, lay.title * sy, fade(WORDS.title1));
    place(S.sub1, X, ((lay.sub[0] + lay.sub[lay.sub.length - 1]) / 2) * sy, fade(WORDS.sub1));
    place(S.songs, X, lay.songs * sy, fade(WORDS.songs));
    place(S.title2, X, lay.title2 * sy, fade(WORDS.title2));
    place(S.sub2, X, lay.sub2 * sy, fade(WORDS.sub2));
    place(S.month, X, lay.month * sy, fade(WORDS.month));
    renderer.render(scene, camera);
  }
  function dispose() { for (const d of trash) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
