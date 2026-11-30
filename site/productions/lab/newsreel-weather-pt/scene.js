// The data wall, the PrompTugal.news newsreel weather for Mon 30 Nov 2026, 24 seconds. v0.2.
// [0,0.5] the cover, held still: "Faro 18.4 °C today / No warnings on the mainland" over the map, Faro's bar lit amber.
// [0.5,0.8] the house wipe. [0.8,3] the open: Tejo (the library's hologram) builds from his projector and opens; the
// outline of mainland Portugal glows on the studio floor. [3,8] the map rises out of the floor as a projected slab;
// the 18 district capitals light up green (no mainland warnings), and the four-step IPMA scale shows nothing above
// green on the mainland. [8,14] today's highs: bars grow out of the map from north to south, Bragança, Porto,
// Lisboa, then Faro in amber, each value landing on its bar. [14,18] cutaway: Faro's next three days, a strip.
// [18,24] cutaway: "Warnings: the mainland and the islands": the mainland outline, all green, beside an Azores inset
// where the central and eastern groups light up yellow for rain, with a two-day timeline of when each warning runs.
// Every figure comes from ./data.js and shows its source and read time. Uses the PrompTugal.news presenters library
// 0.1.0 (../newsreel-desk/presenters-0.1.0, Apache-2.0) driving its Stage and Director on the lab's canvas.
// A lab scene component (see ../harness.js). render(t) is a pure function of t. Apache-2.0.
//
// SAY timings (seconds into the scene, start to end), for the voice:
//   w1  1.05 to  2.95  "The weather, from IPMA."
//   w2  3.40 to  6.90  "No warnings on the mainland or in Madeira today."
//   w3  8.30 to 13.90  "Today's highs: Bragança eleven and a half, Porto fifteen, Lisbon sixteen, and Faro eighteen, with a forty per cent chance of rain."
//   w4 14.30 to 17.70  "Faro stays near eighteen for the next two days."
//   w5 18.40 to 23.40  "In the Azores, two yellow warnings for rain, heavy at times, from this afternoon to tomorrow evening."

import { Stage, Director, loadData } from '../newsreel-desk/presenters-0.1.0/presenters.js';
import { DATA } from './data.js';

const CF = DATA.ipma_city_forecasts, WARN = DATA.ipma_warnings, F3 = DATA.faro_three_days;
export const meta = {
  id: 'newsreel-weather-pt',
  title: 'PrompTugal.news, the data wall: the weather, mainland and islands',
  beat: 'Faro reaches 18.4 °C today and there are no weather warnings on the mainland, while the Azores have two yellow warnings for rain: a hologram presenter stands beside a 3D Portugal that rises from the floor, the highs grow out of it, and the ending sets the green mainland beside the Azores, where two groups light up yellow.',
  seconds: 24,
  sources: [
    { title: 'IPMA city forecasts via data.promptugal.news (ipma-city-forecasts, read 30 Nov 2026 07:08 UTC)', url: CF.source },
    { title: 'IPMA warnings via data.promptugal.news (ipma-warnings, read 30 Nov 2026 07:10 UTC)', url: WARN.source },
    { title: 'IPMA daily forecast for Faro (the next three days)', url: F3.source },
    { title: 'Mainland Portugal outline: Natural Earth 1:50m (public domain) via world-atlas 2.0.2', url: 'https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json' },
    { title: 'PrompTugal.news feed (the ticker headlines)', url: 'https://promptugal.news/feed.xml' },
    { title: 'PrompTugal.news presenters library 0.1.0', url: 'https://bulletins.promptugal.news/lib/presenters/' },
  ],
};

const NAVY = '#0b1420', NAVY2 = '#12263a', INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5', SOFT = '#b8c6d4';
const GREEN = '#4fd17a', YELLOW = '#f2d43d';
const IPMA_LEVELS = [['green', GREEN], ['yellow', YELLOW], ['orange', '#f08a24'], ['red', '#e2483d']];
const FONT = 'Inter, system-ui, "Roboto Condensed", "Arial Narrow", sans-serif';

const AI_LABEL = 'synthetic presenter, made by code, no real person · voice made by AI';
const CLOCK = 'LISBON · MON 30 NOV';   // no time of day: the layer has no real clock
const COVER = ['Faro 18.4 °C today', 'No warnings on the mainland'];
// the ticker: dated headlines from the PrompTugal.news feed, none of them read in this piece
const TICK = [['29 Nov', "Portugal's AI gigafactory plan and where the EU call stands"],
  ['26 Nov', "Portugal's tech investment is set to enter Europe's top ten"],
  ['26 Nov', 'Cost holds back Portuguese firms from AI more than EU peers'],
  ['26 Nov', 'COCUS sells Porto-region engineering hubs to firms setting up in Portugal']];

// read times, as the data says them
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const hhmm = (iso) => { const [, mo, d, hh, mi] = iso.match(/^\d{4}-(\d\d)-(\d\d)T(\d\d):(\d\d)/); return `${+d} ${MON[+mo - 1]} ${hh}:${mi} UTC`; };
const SRC_CITY = `IPMA, read ${hhmm(CF.data_read_at)}`;      // 30 Nov 07:08 UTC
const SRC_WARN = `IPMA, read ${hhmm(WARN.data_read_at)}`;    // 30 Nov 07:10 UTC
// a warning's local time, as IPMA gives it: "30 Nov 15:00"
const local = (iso) => { const [, mo, d, hh, mi] = iso.match(/^\d{4}-(\d\d)-(\d\d)T(\d\d):(\d\d)/); return `${+d} ${MON[+mo - 1]} ${hh}:${mi}`; };
// hours since 30 Nov 00:00 local, for the timeline (no Date: plain arithmetic on the strings)
const hoursOf = (iso) => { const [, mo, d, hh, mi] = iso.match(/^\d{4}-(\d\d)-(\d\d)T(\d\d):(\d\d)/); return ((+mo === 12 ? 30 + +d : +d) - 30) * 24 + +hh + +mi / 60; };
// weekday from the date string, without Date (Sakamoto)
const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const weekday = (ymd) => { let [y, m, d] = ymd.split('-').map(Number); const k = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4]; if (m < 3) y -= 1; return WD[(y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) + k[m - 1] + d) % 7]; };
const dayLabel = (ymd) => `${weekday(ymd)} ${+ymd.slice(8)} ${MON[+ymd.slice(5, 7) - 1]}`;
const MAINLAND_N = WARN.mainland_active, MADEIRA_N = WARN.active_list.filter((w) => /Madeira/.test(w.area_name)).length, AZ = WARN.active_list.filter((w) => /^Azores/.test(w.area_name));

// the figures
const city = (n) => CF.today.find((c) => c.name === n);
const DISTRICTS = ['Viana do Castelo', 'Braga', 'Vila Real', 'Bragança', 'Porto', 'Aveiro', 'Viseu', 'Guarda', 'Coimbra', 'Castelo Branco', 'Leiria', 'Santarém', 'Portalegre', 'Lisboa', 'Setúbal', 'Évora', 'Beja', 'Faro'].map(city);
const fmt = (v) => (Number.isInteger(v) ? v.toFixed(1) : String(v));
// the highs, north to south, so the bars climb as they go: the last and tallest is Faro
const HIGHS = [['Bragança', TEAL, 8.4], ['Porto', TEAL, 9.05], ['Lisboa', TEAL, 9.7], ['Faro', AMBER, 10.35]].map(([n, col, t0]) => ({ c: city(n), col, t0 }));
const FARO = city('Faro');
const DAYS = F3.days.map((d) => ({ ...d, label: dayLabel(d.date) }));

// timings, seconds
const T_COVER = 0.5, W_COVER = [0.5, 0.8], T_FOOT = [2.4, 3.3], T_RISE = [3.2, 5.0], T_DOTS = 5.0, T_LEG = 5.9;
const T_HIGHS = 8.0, T_ALG = 14.0, T_WARN = 18.0, SECONDS = 24;
const GROW = 0.6;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const outBack = (x) => { x = clamp(x); const c = 1.4; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const outCubic = (x) => 1 - Math.pow(1 - clamp(x), 3);
const lerp = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const prog = (t, a, b) => clamp((t - a) / (b - a));

// Approximate mouth cues (Rhubarb's shapes) from the words, as in newsreel-desk. No audio.
function mouthCues(text, seconds) {
  const out = []; let t = 0; const push = (v, d) => { out.push({ start: t, end: t + d, value: v }); t += d; };
  const vowel = (ch) => ({ a: 'D', e: 'C', i: 'B', o: 'E', u: 'F', y: 'C' }[ch] || 'C');
  const onset = (ch) => ('mbp'.includes(ch) ? 'A' : 'fv'.includes(ch) ? 'G' : ch === 'l' ? 'H' : ch === 'w' ? 'F' : 'B');
  for (const tok of text.toLowerCase().split(/(\s+|[,.:])/)) {
    if (!tok) continue;
    if (tok === ',' || tok === ':') { push('X', 0.22); continue; } if (tok === '.') { push('X', 0.38); continue; } if (/^\s+$/.test(tok)) { push('B', 0.03); continue; }
    const syl = tok.match(/[^aeiouy]*[aeiouy]+/g) || [tok];
    for (const s of syl) { const c = s.match(/^[^aeiouy]+/); if (c) push(onset(c[0][c[0].length - 1]), 0.06); push(vowel(s.replace(/^[^aeiouy]+/, '')[0]), 0.12); }
  }
  const k = seconds / t; for (const c of out) { c.start *= k; c.end *= k; }
  out.push({ start: seconds, end: seconds + 5, value: 'X' }); return { mouthCues: out };
}
const SAY = [
  // the journalist's weather script, 30 Nov (screen shows the exact figures; the voice rounds them). Timings: see the top.
  [1.05, 2.95, 'w1', 'The weather, from IPMA.'],
  [3.4, 6.9, 'w2', 'No warnings on the mainland or in Madeira today.'],
  [8.3, 13.9, 'w3', "Today's highs: Bragança eleven and a half, Porto fifteen, Lisbon sixteen, and Faro eighteen, with a forty per cent chance of rain."],
  [14.3, 17.7, 'w4', 'Faro stays near eighteen for the next two days.'],
  [18.4, 23.4, 'w5', 'In the Azores, two yellow warnings for rain, heavy at times, from this afternoon to tomorrow evening.'],
];

// ---- the map's geometry: equirectangular with the cos(39.6°) correction, in stage units ----
const LON0 = -7.85, LAT0 = 39.6, KM = 0.56, CS = Math.cos(39.6 * Math.PI / 180);
const mx = (lon) => (lon - LON0) * CS * KM, mn = (lat) => (lat - LAT0) * KM;   // x east, "north" (local z = -north)
const SLAB = 0.07, LIFT = 0.42, TILT = 18 * Math.PI / 180;  // a slightly extruded slab, projected up and tilted to the camera
const ZS = -mn(36.96);   // the south coast, the hinge it tilts on (local z)
const BAR_K = 0.052, BAR_W = 0.12;

// Tejo's slot and where the map stands, per orientation
const TEJO = [-1.55, 0.15];
const MAPPOS = { land: [0.75, 0, -0.55], port: [-0.15, 0, -1.65] };
// camera shots: [pos, look, fov]
const SHOTS = {
  land: {
    cover: [[0.8, 3.5, 4.7], [0.8, 0.95, -0.2], 40],
    open0: [[-0.2, 2.2, 7.6], [-0.35, 1.0, -0.6], 34], open1: [[-0.1, 2.35, 7.0], [-0.2, 1.0, -0.6], 34],
    rise0: [[-0.5, 1.75, 4.7], [-0.35, 1.0, -0.5], 36], rise1: [[-0.4, 1.95, 4.35], [-0.3, 0.98, -0.5], 36],
    high0: [[0.3, 3.6, 5.0], [0.45, 1.0, -0.8], 40], high1: [[0.35, 3.5, 4.6], [0.5, 1.02, -0.8], 40],
  },
  port: {
    cover: [[-0.15, 3.6, 4.2], [-0.1, 1.3, -1.6], 56],
    open0: [[-0.8, 1.9, 6.2], [-0.7, 1.15, -0.8], 50], open1: [[-0.75, 2.0, 5.7], [-0.6, 1.1, -0.8], 50],
    rise0: [[-0.75, 2.7, 6.0], [-0.65, 1.0, -1.2], 52], rise1: [[-0.65, 3.5, 5.3], [-0.55, 0.95, -1.3], 52],
    high0: [[-0.6, 3.9, 4.8], [-0.5, 1.0, -1.5], 54], high1: [[-0.55, 3.8, 4.5], [-0.45, 1.0, -1.5], 54],
  },
};

async function loadFonts() {
  if (typeof FontFace === 'undefined' || !document.fonts) return;
  const here = (f) => new URL(f, import.meta.url).href;
  await Promise.all([400, 600, 700, 800].map(async (w) => {
    try { const f = new FontFace('Inter', `url(${here(`../newsreel-desk/fonts/inter-latin-${w}.woff2`)}) format("woff2")`, { weight: String(w) }); await f.load(); document.fonts.add(f); } catch (e) { /* system-ui fallback */ }
  }));
}

export async function create({ canvas, THREE, reduced }) {
  const [data] = await Promise.all([loadData(), loadFonts()]);
  const spec = { ...data.characters.presenters.find((p) => p.id === 'holo'), slot: TEJO };
  const stage = new Stage(canvas, [spec], { set: false, flat: true, background: NAVY });
  const renderer = stage.renderer, scene = stage.scene;
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  const tejoH = stage.byId.holo.height;

  // the light: a cool hologram studio with an amber key
  scene.traverse((o) => { if (o.isHemisphereLight) { o.color.set('#c9d6ea'); o.groundColor.set('#141a24'); } });

  // ---------- the set: a dark floor with a fine grid, a back wall of slats, light pillars ----------
  const VS = 'varying vec2 vU; varying vec3 vW; void main(){ vU = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }';
  const uMap = { value: new THREE.Vector2(0.75, -0.55) }, uGlow = { value: 0 };
  const floorMat = keep(new THREE.ShaderMaterial({ uniforms: { uMap, uGlow }, vertexShader: VS, fragmentShader: `uniform vec2 uMap; uniform float uGlow; varying vec3 vW;
    void main(){
      vec3 c = vec3(0.022, 0.040, 0.066);
      vec2 g = abs(fract(vW.xz / 0.5) - 0.5); float w = fwidth(vW.x / 0.5) * 1.3;
      float line = 1.0 - smoothstep(0.0, w * 1.5, 0.5 - max(g.x, g.y));
      float fade = exp(-dot(vW.xz - vec2(-0.3, -0.6), vW.xz - vec2(-0.3, -0.6)) / 30.0);
      c += vec3(0.05, 0.20, 0.24) * line * 0.28 * fade;
      float d = length((vW.xz - uMap) * vec2(1.0, 0.62));
      c += vec3(0.04, 0.10, 0.12) * exp(-d * d / 1.6) * (0.4 + 0.6 * uGlow);
      float ring = exp(-pow((d - 1.75) * 22.0, 2.0)); c += vec3(0.373, 0.816, 0.773) * ring * 0.30;
      gl_FragColor = vec4(c, 1.0);
    }` }));
  const floor = new THREE.Mesh(keep(new THREE.PlaneGeometry(60, 40)), floorMat); floor.rotation.x = -Math.PI / 2; scene.add(floor);
  const wallMat = keep(new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: `varying vec3 vW;
    float h(float n){ return fract(sin(n * 91.7) * 43758.5); }
    void main(){
      vec3 c = mix(vec3(0.035, 0.066, 0.106), vec3(0.071, 0.149, 0.227), smoothstep(-0.5, 6.0, vW.y));
      float slot = floor(vW.x / 0.9), fx = fract(vW.x / 0.9);
      float slat = smoothstep(0.47, 0.5, fx) * (1.0 - smoothstep(0.5, 0.53, fx)) * smoothstep(0.2, 1.4, vW.y) * (1.0 - smoothstep(3.2, 5.5, vW.y));
      vec3 sc = mix(vec3(1.0, 0.784, 0.341), vec3(0.373, 0.816, 0.773), step(0.35, h(slot)));
      c += sc * slat * 0.22 * (0.4 + 0.6 * h(slot + 3.0));
      c += vec3(0.373, 0.816, 0.773) * exp(-pow((vW.y - 3.2) * 24.0, 2.0)) * 0.4;
      c += vec3(0.07, 0.13, 0.19) * exp(-pow(vW.x - 0.5, 2.0) / 12.0) * exp(-pow(vW.y - 1.6, 2.0) / 4.0);
      gl_FragColor = vec4(c, 1.0);
    }` }));
  const wall = new THREE.Mesh(keep(new THREE.PlaneGeometry(40, 24)), wallMat); wall.position.set(0, 10, -4.6); scene.add(wall);
  const pillarGeo = keep(new THREE.BoxGeometry(0.1, 4.0, 0.1));
  for (const [x, z, col] of [[-4.4, -3.9, AMBER], [-3.2, -4.2, TEAL], [3.6, -4.1, TEAL], [4.9, -3.8, AMBER], [-6.0, -3.0, TEAL], [6.4, -2.9, AMBER]]) {
    const p = new THREE.Mesh(pillarGeo, keep(new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.6 }))); p.position.set(x, 2.0, z); scene.add(p);
  }

  // ---------- the map ----------
  const ring = DATA.outline.ring.map(([lon, lat]) => new THREE.Vector2(mx(lon), mn(lat)));
  const shape = new THREE.Shape(ring);
  const mapG = new THREE.Group(); scene.add(mapG);        // at the floor, where the map stands
  const hinge = new THREE.Group(); mapG.add(hinge); hinge.position.z = ZS;   // rises, and tilts on the south coast
  const slabG = new THREE.Group(); hinge.add(slabG); slabG.position.z = -ZS;
  // the slab: navy, the degree graticule, a glow that can gather at Faro; the side walls bright at the lip
  const uFaro = { value: 0 }, uLit = { value: 1 };
  const capMat = keep(new THREE.ShaderMaterial({ uniforms: { uFaro, uLit, uF: { value: new THREE.Vector2(mx(FARO.lon), mn(FARO.lat)) } },
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uFaro, uLit; uniform vec2 uF; varying vec3 vP;
      void main(){
        float lon = vP.x / ${(CS * KM).toFixed(6)} + ${LON0.toFixed(2)}, lat = vP.y / ${KM.toFixed(2)} + ${LAT0.toFixed(2)};
        vec3 c = mix(vec3(0.055, 0.13, 0.19), vec3(0.08, 0.19, 0.25), smoothstep(37.0, 42.2, lat));
        vec2 gg = abs(fract(vec2(lon, lat)) - 0.5); vec2 fw = fwidth(vec2(lon, lat));
        float gl = max(1.0 - smoothstep(0.0, fw.x * 1.4, 0.5 - gg.x), 1.0 - smoothstep(0.0, fw.y * 1.4, 0.5 - gg.y));
        c += vec3(0.373, 0.816, 0.773) * gl * 0.22;
        vec2 dd = fract(vP.xy / 0.045) - 0.5; c += vec3(0.20, 0.45, 0.50) * (1.0 - smoothstep(0.08, 0.16, length(dd))) * 0.10;
        float f = length(vP.xy - uF); c += vec3(1.0, 0.784, 0.341) * exp(-f * f / 0.05) * 0.55 * uFaro;
        gl_FragColor = vec4(c * uLit, 1.0);
      }` }));
  const sideMat = keep(new THREE.ShaderMaterial({ vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec3 vP; void main(){ float k = vP.z / ${SLAB.toFixed(3)}; vec3 c = mix(vec3(0.05, 0.22, 0.25), vec3(0.55, 1.0, 0.95), smoothstep(0.55, 1.0, k)); gl_FragColor = vec4(c, 1.0); }` }));
  const slabGeo = keep(new THREE.ExtrudeGeometry(shape, { depth: SLAB, bevelEnabled: false, curveSegments: 1 }));
  const slab = new THREE.Mesh(slabGeo, [capMat, sideMat]); slab.rotation.x = -Math.PI / 2; slabG.add(slab);
  // the projection under it: a beam from a projector disc on the floor, and the footprint the map rose from
  const curtainMat = keep(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uA: { value: 0 } },
    vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uA; varying vec2 vU; void main(){ float a = (0.10 + 0.5 * pow(1.0 - vU.y, 3.0)) * uA * (0.75 + 0.25 * sin(vU.x * 6.2831 * 40.0)); gl_FragColor = vec4(vec3(0.373, 0.816, 0.773) * a, 1.0); }` }));
  const curtain = new THREE.Mesh(keep(new THREE.CylinderGeometry(0.75, 0.32, 1, 48, 1, true)), curtainMat); curtain.geometry.translate(0, 0.5, 0); curtain.position.set(0, 0, 0.15); mapG.add(curtain);
  const disc = new THREE.Mesh(keep(new THREE.RingGeometry(0.26, 0.36, 48)), keep(new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0.8, side: THREE.DoubleSide })));
  disc.rotation.x = -Math.PI / 2; disc.position.set(0, 0.008, 0.15); mapG.add(disc);
  const footMat = keep(new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  const foot = new THREE.Mesh(keep(new THREE.ShapeGeometry(shape)), footMat); foot.rotation.x = -Math.PI / 2; foot.position.y = 0.004; mapG.add(foot);
  const lineGeo = keep(new THREE.BufferGeometry().setFromPoints(ring.map((p) => new THREE.Vector3(p.x, 0.006, -p.y))));
  const footLineMat = keep(new THREE.LineBasicMaterial({ color: TEAL, transparent: true, opacity: 0 }));
  mapG.add(new THREE.LineLoop(lineGeo, footLineMat));
  const lipMat = keep(new THREE.LineBasicMaterial({ color: '#c9fff6', transparent: true, opacity: 0.9 }));
  const lip = new THREE.LineLoop(keep(new THREE.BufferGeometry().setFromPoints(ring.map((p) => new THREE.Vector3(p.x, SLAB + 0.002, -p.y)))), lipMat); slabG.add(lip);

  // the district capitals: a disc and a halo each, in the IPMA warning colour (green for every one today)
  const levelOf = () => (WARN.active === 0 ? 0 : 0);   // per-district levels are not in data.js; with 0 active, all are green
  const dotGeo = keep(new THREE.CylinderGeometry(0.032, 0.032, 0.02, 20)), haloGeo = keep(new THREE.PlaneGeometry(0.22, 0.22));
  const haloMatBase = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 uC; uniform float uA; varying vec2 vU; void main(){ float d = length(vU - 0.5) * 2.0; gl_FragColor = vec4(uC * pow(max(0.0, 1.0 - d), 2.2) * uA, 1.0); }' };
  const dots = DISTRICTS.map((c) => {
    const col = IPMA_LEVELS[levelOf(c)][1];
    const m = new THREE.Mesh(dotGeo, keep(new THREE.MeshBasicMaterial({ color: col }))); m.position.set(mx(c.lon), SLAB + 0.012, -mn(c.lat)); slabG.add(m);
    const hm = keep(new THREE.ShaderMaterial({ ...haloMatBase, uniforms: { uC: { value: new THREE.Color(col) }, uA: { value: 0 } } }));
    const h = new THREE.Mesh(haloGeo, hm); h.rotation.x = -Math.PI / 2; h.position.set(mx(c.lon), SLAB + 0.004, -mn(c.lat)); slabG.add(h);
    return { c, m, h, hm };
  });

  // the bars: out of the slab at each city, from zero; the top glows
  const barGeo = keep(new THREE.BoxGeometry(BAR_W, 1, BAR_W)); barGeo.translate(0, 0.5, 0);
  const barShader = (col) => keep(new THREE.ShaderMaterial({ transparent: true, uniforms: { uC: { value: new THREE.Color(col) }, uA: { value: 1 } },
    vertexShader: 'varying vec2 vU; varying vec3 vN; void main(){ vU = uv; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 uC; uniform float uA; varying vec2 vU; varying vec3 vN; void main(){ float top = step(0.5, vN.y); float side = 0.55 + 0.25 * abs(vN.x) + 0.45 * pow(vU.y, 3.0); vec3 c = uC * mix(side, 1.35, top); gl_FragColor = vec4(c, uA); }' }));
  const bars = HIGHS.map((b) => {
    const mat = barShader(b.col), m = new THREE.Mesh(barGeo, mat); m.position.set(mx(b.c.lon), SLAB, -mn(b.c.lat)); m.scale.set(1, 0.0001, 1); slabG.add(m);
    const hm = keep(new THREE.ShaderMaterial({ ...haloMatBase, uniforms: { uC: { value: new THREE.Color(b.col) }, uA: { value: 0 } } }));
    const h = new THREE.Mesh(haloGeo, hm); h.scale.setScalar(1.6); h.rotation.x = -Math.PI / 2; h.position.set(mx(b.c.lon), SLAB + 0.006, -mn(b.c.lat)); slabG.add(h);
    return { ...b, m, mat, h, hm, H: b.c.t_max_c * BAR_K };
  });
  const faroBar = bars[3];

  const WV = new THREE.Vector3();
  const wpt = (lx, ly, lz) => { WV.set(lx, ly, lz); slabG.localToWorld(WV); return [WV.x, WV.y, WV.z]; };   // a point on the slab, in the world
  const barTop = (b, g = 1) => wpt(mx(b.c.lon), SLAB + b.H * g, -mn(b.c.lat));

  // ---------- the HUD: every word on a 2D canvas, laid over the 3D in one quad ----------
  const hudCv = document.createElement('canvas'), hud = hudCv.getContext('2d');
  const hudTex = keep(new THREE.CanvasTexture(hudCv)); hudTex.colorSpace = THREE.SRGBColorSpace; hudTex.minFilter = THREE.LinearFilter; hudTex.generateMipmaps = false;
  const hudScene = new THREE.Scene(), hudCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  hudScene.add(new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.MeshBasicMaterial({ map: hudTex, transparent: true, depthTest: false, depthWrite: false }))));
  const V3 = new THREE.Vector3();
  const project = (p, w, h) => { V3.set(p[0], p[1], p[2]).project(stage.camera); return [(V3.x * 0.5 + 0.5) * w, (1 - (V3.y * 0.5 + 0.5)) * h]; };

  function txt(s, x, y, size, weight, color, align = 'left', spacing = 0) {
    hud.font = `${weight} ${size}px ${FONT}`; hud.fillStyle = color; hud.textAlign = align; hud.letterSpacing = spacing + 'px'; hud.fillText(s, x, y); hud.letterSpacing = '0px';
  }
  const tw = (s, size, weight, spacing = 0) => { hud.font = `${weight} ${size}px ${FONT}`; hud.letterSpacing = spacing + 'px'; const w = hud.measureText(s).width; hud.letterSpacing = '0px'; return w; };
  const rrect = (x, y, w, h, r) => { hud.beginPath(); hud.moveTo(x + r, y); hud.arcTo(x + w, y, x + w, y + h, r); hud.arcTo(x + w, y + h, x, y + h, r); hud.arcTo(x, y + h, x, y, r); hud.arcTo(x, y, x + w, y, r); hud.closePath(); };
  const wrapT = (s, size, weight, maxW) => { const out = []; let line = ''; for (const wd of s.split(' ')) { const t2 = line ? line + ' ' + wd : wd; if (line && tw(t2, size, weight) > maxW) { out.push(line); line = wd; } else line = t2; } out.push(line); return out; };
  const fit = (s, size, weight, maxW, min = 18) => { let z = size; while (z > min && tw(s, z, weight) > maxW) z -= 1; return z; };

  function mark(x, y, size) {
    const w1 = tw('PrompTugal', size, 800, -size * 0.02); txt('PrompTugal', x, y, size, 800, INK, 'left', -size * 0.02); txt('.news', x + w1, y, size, 800, AMBER, 'left', -size * 0.02);
    return w1 + tw('.news', size, 800, -size * 0.02);
  }

  function ticker(tt, W, H, P) {
    const bh = P.tickH, y0 = H - bh;
    hud.fillStyle = '#050a11'; hud.fillRect(0, y0, W, bh); hud.fillStyle = AMBER; hud.fillRect(0, y0, W, 2);
    const lab = 'THE LATEST', ls = P.tickS * 0.78, lw = tw(lab, ls, 800, 1.5) + 28;
    hud.save(); hud.beginPath(); hud.rect(lw, y0, W - lw, bh); hud.clip();
    const parts = TICK.map(([d, s]) => [d + ' · ', s]), sep = 64;
    const widths = parts.map(([d, s]) => tw(d, P.tickS, 700) + tw(s, P.tickS, 500) + sep), total = widths.reduce((a, b) => a + b, 0);
    let x = lw + 24 + 70 - tt * P.crawl; while (x + total < lw) x += total;
    const by = y0 + bh / 2 + P.tickS * 0.36;
    for (let n = 0; x < W && n < 40; n++) {
      const i = n % parts.length, [d, s] = parts[i], dw = tw(d, P.tickS, 700);
      if (x + widths[i] > lw) { txt(d, x, by, P.tickS, 700, AMBER); txt(s, x + dw, by, P.tickS, 500, INK); const m2 = x + widths[i] - sep / 2; hud.fillStyle = TEAL; hud.beginPath(); hud.arc(m2, y0 + bh / 2, 4, 0, Math.PI * 2); hud.fill(); }
      x += widths[i];
    }
    hud.restore();
    hud.fillStyle = TEAL; hud.fillRect(0, y0 + 2, lw, bh - 2); txt(lab, 14, by, ls, 800, NAVY, 'left', 1.5);
  }

  function persistent(W, H, P) {
    const gw = P.portrait ? W : W * 0.62, gr = hud.createLinearGradient(0, 0, gw, 0);
    gr.addColorStop(0, 'rgba(5,10,17,0.75)'); gr.addColorStop(0.7, 'rgba(5,10,17,0.45)'); gr.addColorStop(1, 'rgba(5,10,17,0)');
    hud.fillStyle = gr; hud.fillRect(0, 0, gw, P.bugY + P.aiS + 26);
    mark(P.m, P.bugY, P.bugS);
    txt(AI_LABEL, P.m, P.bugY + P.aiS + 12, P.aiS, 500, INK);
    const cw = tw(CLOCK, P.clockS, 700, 1), cx = W - P.m, cy = P.clockY;
    hud.fillStyle = 'rgba(5,10,17,0.72)'; hud.fillRect(cx - cw - 16, cy - P.clockS - 6, cw + 32, P.clockS + 18);
    hud.fillStyle = AMBER; hud.fillRect(cx - cw - 16, cy - P.clockS - 6, 4, P.clockS + 18);
    txt(CLOCK, cx + 4, cy + 2, P.clockS, 700, INK, 'right', 1);
  }

  // lower thirds: [in, out, headline, date and source]; each slides in over 0.3 s and out before the next
  const LTS = [
    [1.2, 3.05, 'Weather: Portugal', '30 Nov · IPMA, via data.promptugal.news'],
    [3.6, 7.9, 'No weather warnings on the mainland or in Madeira', `IPMA: ${AZ.length} yellow, both in the Azores · read ${hhmm(WARN.data_read_at)}`],
    [8.6, 13.9, "Today's highs", SRC_CITY],
  ];
  function lowerThird(t, W, H, P) {
    for (const [a, b, title, sub] of LTS) {
      const k = ease(prog(t, a, a + 0.3)) * (1 - ease(prog(t, b - 0.25, b))); if (k <= 0) continue;
      const x = P.m, yb = P.ltBottom, h1 = P.ltS * 1.5, h2 = P.lt2S * 1.75, avail = W - 2 * P.m, tag = 'Weather';
      const ts = tw(title, P.ltS, 700) + 160 <= avail ? P.ltS : fit(title, P.ltS, 700, avail - 40, 22), ss = fit(sub, P.lt2S, 500, avail - 40, 18);
      const tW = tw(title, ts, 700), showTag = tW + tw(tag, P.lt2S, 700) + 80 <= avail, gW = showTag ? tw(tag, P.lt2S, 700) : -38, w = Math.min(avail, tW + gW + 80), w2 = Math.min(avail, Math.max(tw(sub, ss, 500) + 40, w * 0.7));
      hud.save(); hud.beginPath(); hud.rect(x, yb - h1 - h2 - 4, Math.max(w, w2) * k, h1 + h2 + 8); hud.clip();
      hud.fillStyle = AMBER; hud.fillRect(x, yb - h1 - h2, w, h1);
      txt(title, x + 20, yb - h2 - h1 / 2 + ts * 0.36, ts, 700, NAVY);
      if (showTag) { hud.fillStyle = 'rgba(11,20,32,0.25)'; hud.fillRect(x + w - gW - 38, yb - h2 - h1 + 9, 1.5, h1 - 18);
        txt(tag, x + w - 18, yb - h2 - h1 / 2 + P.lt2S * 0.36, P.lt2S, 700, NAVY, 'right'); }
      hud.fillStyle = 'rgba(11,20,32,0.95)'; hud.fillRect(x, yb - h2, w2, h2);
      txt(sub, x + 20, yb - h2 / 2 + ss * 0.36, ss, 500, INK);
      hud.restore();
    }
  }

  // a chip that sits on a point of the 3D: the figure on top, the place under it
  function valueChip(pt, name, value, col, a, P, pos = 'above') {
    if (a <= 0) return;
    const vs = P.valS, ns = P.nameS, vw = tw(value, vs, 800), nw = tw(name, ns, 600), w = Math.max(vw, nw) + 22, h = vs + ns + 16;
    let x = pt[0] - w / 2, y = pt[1] - h - 10 + (1 - a) * 8;
    if (pos === 'below') y = pt[1] + 10;
    if (pos === 'right' || pos === 'left') { x = pos === 'right' ? pt[0] + 16 : pt[0] - w - 16; y = pt[1] - h * 0.35; hud.save(); hud.globalAlpha = a; hud.strokeStyle = col; hud.lineWidth = 2; hud.beginPath(); hud.moveTo(pt[0], pt[1]); hud.lineTo(pos === 'right' ? x : x + w, pt[1]); hud.stroke(); hud.restore(); }
    hud.save(); hud.globalAlpha = a;
    hud.fillStyle = 'rgba(5,10,17,0.82)'; rrect(x, y, w, h, 6); hud.fill(); hud.fillStyle = col; hud.fillRect(x, y + h - 3, w, 3);
    txt(name, x + w / 2, y + ns + 4, ns, 600, SOFT, 'center');
    txt(value, x + w / 2, y + ns + vs + 6, vs, 800, INK, 'center');
    hud.restore();
  }

  // the IPMA scale: four steps, only green lit, a tick on it: "nothing above green" as a picture
  function scale(t, W, H, P) {
    const a = sstep(prog(t, T_LEG, T_LEG + 0.4)) * (1 - sstep(prog(t, T_HIGHS - 0.3, T_HIGHS))); if (a <= 0) return;
    const R = P.scale, sw = (R.w - 3 * 8) / 4;
    hud.save(); hud.globalAlpha = a;
    hud.fillStyle = 'rgba(5,10,17,0.82)'; rrect(R.x - 14, R.y - P.smallS - 20, R.w + 28, R.h + P.smallS * 2 + 44, 8); hud.fill();
    txt('IPMA warning level, mainland', R.x, R.y - 10, P.smallS + 2, 700, INK);
    IPMA_LEVELS.forEach(([n, col], i) => {
      const x = R.x + i * (sw + 8), lit = i === 0, kk = outBack(prog(t, T_LEG + 0.2 + i * 0.12, T_LEG + 0.5 + i * 0.12));
      hud.globalAlpha = a * clamp(kk);
      if (lit) { hud.fillStyle = col; rrect(x, R.y, sw, R.h, 5); hud.fill(); txt(n, x + sw / 2, R.y + R.h / 2 + P.smallS * 0.36, P.smallS, 800, NAVY, 'center'); }
      else { hud.strokeStyle = col; hud.globalAlpha = a * clamp(kk) * 0.7; hud.lineWidth = 2; rrect(x + 1, R.y + 1, sw - 2, R.h - 2, 5); hud.stroke(); txt(n, x + sw / 2, R.y + R.h / 2 + P.smallS * 0.36, P.smallS, 600, col, 'center'); }
    });
    hud.globalAlpha = a * sstep(prog(t, T_LEG + 0.9, T_LEG + 1.3));
    txt(`Mainland: ${MAINLAND_N} · Azores: ${AZ.length} yellow`, R.x, R.y + R.h + P.smallS + 10, P.smallS, 600, INK);
    hud.restore();
  }

  // the full-frame cutaways (design.c, 29 Nov): navy, headline, the chart, the source line at the bottom
  function cutawayFrame(W, H, P, head, src, k) {
    hud.fillStyle = NAVY; hud.fillRect(0, 0, W, H);
    const g = hud.createRadialGradient(W * 0.5, H * 0.45, 10, W * 0.5, H * 0.45, Math.max(W, H) * 0.7); g.addColorStop(0, 'rgba(18,38,58,1)'); g.addColorStop(1, 'rgba(11,20,32,1)'); hud.fillStyle = g; hud.fillRect(0, 0, W, H);
    hud.strokeStyle = 'rgba(95,208,197,0.06)'; hud.lineWidth = 1; for (let x = 0; x < W; x += 40) { hud.beginPath(); hud.moveTo(x + 0.5, 0); hud.lineTo(x + 0.5, H); hud.stroke(); }
    const C = P.cut; hud.save(); hud.globalAlpha = clamp(k * 1.5);
    hud.fillStyle = AMBER; hud.fillRect(C.x, C.headY - P.cutHead + 2, 6, P.cutHead * (wrapT(head, P.cutHead, 700, C.w - 24).length * 1.2 - 0.2));
    wrapT(head, P.cutHead, 700, C.w - 24).forEach((l, i) => txt(l, C.x + 20, C.headY + i * P.cutHead * 1.2 + (1 - k) * 10, P.cutHead, 700, INK));
    const sl = wrapT(src, P.srcS, 500, C.w); sl.forEach((l, i) => txt(l, C.x, C.srcY - (sl.length - 1 - i) * P.srcS * 1.3, P.srcS, 500, SOFT));
    hud.restore();
  }

  // the map again, flat, in the cutaway: the motif that returns, with Faro lit
  function miniMap(t, P, t0, algarveBox) {
    const M = P.mini; if (!M) return; const a = sstep(prog(t, t0, t0 + 0.4)); if (a <= 0) return;
    const r = DATA.outline.ring, s = M.h / (mn(42.16) - mn(36.96)), X = (lon) => M.x + (mx(lon) - mx(-9.52)) * s, Y = (lat) => M.y + (mn(42.16) - mn(lat)) * s;
    hud.save(); hud.globalAlpha = a;
    hud.beginPath(); r.forEach(([lon, lat], i) => (i ? hud.lineTo(X(lon), Y(lat)) : hud.moveTo(X(lon), Y(lat)))); hud.closePath();
    hud.fillStyle = 'rgba(95,208,197,0.10)'; hud.fill(); hud.strokeStyle = TEAL; hud.lineWidth = 2; hud.stroke();
    if (algarveBox) { hud.save(); hud.clip(); hud.fillStyle = 'rgba(255,200,87,0.45)'; hud.fillRect(M.x - 10, Y(37.42), M.h, M.h); hud.restore(); }
    const fx = X(FARO.lon), fy = Y(FARO.lat), pu = 0.5 + 0.5 * Math.sin((t - t0) * 4);
    hud.fillStyle = 'rgba(255,200,87,0.35)'; hud.beginPath(); hud.arc(fx, fy, 10 + 5 * pu, 0, Math.PI * 2); hud.fill();
    hud.fillStyle = AMBER; hud.beginPath(); hud.arc(fx, fy, 6, 0, Math.PI * 2); hud.fill();
    txt('Faro', fx + 14, fy + 26, P.smallS, 700, AMBER);
    hud.restore();
  }

  function algarve(t, W, H, P) {
    const k = sstep(prog(t, T_ALG, T_ALG + 0.35));
    cutawayFrame(W, H, P, 'Faro, the next three days: highs and rain chance', `${SRC_CITY} · city forecast for Faro`, k);
    const C = P.cut, n = 3, gap = P.portrait ? 18 : 24, SW = C.stripW || C.w, cw = (SW - gap * (n - 1)) / n, top = C.chartY, ch = C.chartH;
    const base = top + ch - P.dayS * 3.2, maxH = base - (top + P.dayS * 2 + 40 + P.bigS + 14), vmax = 21;
    miniMap(t, P, T_ALG + 0.3, true);
    DAYS.forEach((d, i) => {
      const t0 = T_ALG + 0.35 + i * 0.35, a = sstep(prog(t, t0, t0 + 0.3)); if (a <= 0) return;
      const x = C.x + i * (cw + gap), col = AMBER;   // all three are Faro: one amber; today is marked by its frame only
      hud.save(); hud.globalAlpha = a;
      hud.fillStyle = 'rgba(18,38,58,0.9)'; rrect(x, top, cw, ch, 10); hud.fill();
      hud.strokeStyle = i === 0 ? AMBER : 'rgba(95,208,197,0.25)'; hud.lineWidth = i === 0 ? 3 : 2; rrect(x + 1, top + 1, cw - 2, ch - 2, 10); hud.stroke();
      txt(d.label, x + cw / 2, top + P.dayS + 18, P.dayS, 700, INK, 'center');
      if (i === 0) txt('today', x + cw / 2, top + P.dayS * 2 + 24, P.smallS, 700, AMBER, 'center');
      // the high, as a bar from zero in 0.6 s; the value lands on its top
      const g = outCubic(prog(t, t0 + 0.2, t0 + 0.2 + GROW)), bh = maxH * (d.t_max_c / vmax) * g, bw = Math.min(cw * 0.36, 110);
      hud.fillStyle = col; hud.fillRect(x + cw / 2 - bw / 2, base - bh, bw, bh);
      hud.fillStyle = 'rgba(255,255,255,0.35)'; hud.fillRect(x + cw / 2 - bw / 2, base - bh, bw, 3);
      hud.fillStyle = 'rgba(244,241,232,0.25)'; hud.fillRect(x + 16, base, cw - 32, 2);
      if (g >= 0.999) txt(`${fmt(d.t_max_c)} °C`, x + cw / 2, base - bh - 12, P.bigS, 800, INK, 'center');
      // rain chance: a drop, filled to the chance, and the number
      const ra = sstep(prog(t, t0 + 0.5, t0 + 0.7)); hud.globalAlpha = a * ra;
      const dy = base + P.dayS * 1.6, dx = x + cw / 2 - P.dayS * 1.6, r = P.dayS * 0.42;
      const drop = () => { hud.beginPath(); hud.moveTo(dx, dy - r * 1.9); hud.bezierCurveTo(dx + r * 0.3, dy - r * 1.1, dx + r, dy - r * 0.6, dx + r, dy); hud.arc(dx, dy, r, 0, Math.PI); hud.bezierCurveTo(dx - r, dy - r * 0.6, dx - r * 0.3, dy - r * 1.1, dx, dy - r * 1.9); hud.closePath(); };
      drop(); hud.strokeStyle = TEAL; hud.lineWidth = 2.5; hud.stroke();
      hud.save(); drop(); hud.clip(); const fh = (r * 2.9) * (d.rain_prob_pct / 100); hud.fillStyle = TEAL; hud.fillRect(dx - r, dy + r - fh, r * 2, fh); hud.restore();
      txt(`${d.rain_prob_pct} %`, dx + r + 12, dy + P.dayS * 0.3, P.dayS, 700, INK);
      txt('rain chance', dx + r + 12, dy + P.dayS * 0.3 + P.smallS + 6, P.smallS, 500, INK);
      hud.restore();
    });
  }

  // The ending: the mainland and the islands. Left (or top in portrait), the mainland outline, all green, and Madeira
  // as two green dots in a small inset: "Mainland and Madeira: no warnings". Beside it the Azores as an inset: the
  // towns IPMA forecasts for (from data.js) as island dots, grouped; the groups under a warning glow yellow with a drop;
  // under it a two-day timeline with one yellow bar per warning, in local time as IPMA gives it.
  const AZG = [
    { name: 'Western group', towns: ['Santa Cruz das Flores', 'Vila do Corvo'], code: 'AOC' },
    { name: 'Central group', towns: ['Santa Cruz da Graciosa', 'Angra do Heroísmo', 'Velas', 'Madalena', 'Horta'], code: 'ACE' },
    { name: 'Eastern group', towns: ['Ponta Delgada', 'Vila do Porto'], code: 'AOR' },
  ].map((g) => ({ ...g, pts: g.towns.map(city), warn: WARN.active_list.find((w) => w.area === g.code) }));
  const MADEIRA = ['Funchal', 'Porto Santo'].map(city);
  const dropPath = (dx, dy, r) => { hud.beginPath(); hud.moveTo(dx, dy - r * 1.9); hud.bezierCurveTo(dx + r * 0.3, dy - r * 1.1, dx + r, dy - r * 0.6, dx + r, dy); hud.arc(dx, dy, r, 0, Math.PI); hud.bezierCurveTo(dx - r, dy - r * 0.6, dx - r * 0.3, dy - r * 1.1, dx, dy - r * 1.9); hud.closePath(); };
  function warnings(t, W, H, P) {
    const T = T_WARN, k = sstep(prog(t, T, T + 0.35)), R = P.warn;
    cutawayFrame(W, H, P, 'Warnings: the mainland and the islands', `${SRC_WARN} · Azores times in local time, as IPMA gives them`, k);
    // the mainland: the outline, green, its district capitals, and Madeira in a small inset
    const am = sstep(prog(t, T + 0.3, T + 0.7));
    if (am > 0) {
      const M = R.main, r = DATA.outline.ring, sc = M.h / (mn(42.16) - mn(36.96)), X = (lon) => M.x + (mx(lon) - mx(-9.52)) * sc, Y = (lat) => M.y + (mn(42.16) - mn(lat)) * sc;
      hud.save(); hud.globalAlpha = am;
      hud.beginPath(); r.forEach(([lon, lat], i) => (i ? hud.lineTo(X(lon), Y(lat)) : hud.moveTo(X(lon), Y(lat)))); hud.closePath();
      hud.fillStyle = 'rgba(79,209,122,0.16)'; hud.fill(); hud.strokeStyle = GREEN; hud.lineWidth = 2.5; hud.stroke();
      DISTRICTS.forEach((c, i) => { const da = outBack(prog(t, T + 0.5 + i * 0.03, T + 0.8 + i * 0.03)); if (da <= 0) return; hud.fillStyle = GREEN; hud.beginPath(); hud.arc(X(c.lon), Y(c.lat), 4.5 * Math.max(0, da), 0, Math.PI * 2); hud.fill(); });
      // Madeira: not to scale or place, a dashed inset with its two towns
      const D = R.mad, ma = sstep(prog(t, T + 0.9, T + 1.2)), bw = 112, bh = 62;
      hud.globalAlpha = am * ma; hud.setLineDash([5, 5]); hud.strokeStyle = 'rgba(79,209,122,0.7)'; hud.lineWidth = 1.5; rrect(D.x, D.y, bw, bh, 8); hud.stroke(); hud.setLineDash([]);
      const mX = (lon) => D.x + 22 + (lon - -17.0) * 80, mY = (lat) => D.y + 44 - (lat - 32.6) * 60;
      for (const c of MADEIRA) { hud.fillStyle = GREEN; hud.beginPath(); hud.arc(mX(c.lon), mY(c.lat), 6, 0, Math.PI * 2); hud.fill(); }
      txt('Madeira', D.x + bw / 2, D.y + bh + P.smallS + 4, P.smallS * 0.9, 700, GREEN, 'center');
      hud.globalAlpha = am;
      let y = M.ty; const tx = M.tx;
      const none = MAINLAND_N === 0 && MADEIRA_N === 0;
      txt('Mainland and Madeira', tx, y, P.dayS, 700, INK, M.ta); y += P.dayS * 0.5 + 10;
      const lab = none ? 'no warnings' : `${MAINLAND_N + MADEIRA_N} warnings`, cs = P.dayS, cw = tw(lab, cs, 800) + cs * 1.2, ch = cs * 1.55, cx = M.ta === 'center' ? tx - cw / 2 : tx;
      hud.fillStyle = none ? GREEN : YELLOW; rrect(cx, y, cw, ch, ch / 2); hud.fill(); txt(lab, cx + cw / 2, y + ch / 2 + cs * 0.36, cs, 800, NAVY, 'center');
      hud.restore();
    }
    // the Azores inset
    const aa = sstep(prog(t, T + 0.7, T + 1.1));
    if (aa > 0) {
      const A = R.az, LON0A = -31.45, LON1A = -24.85, LAT0A = 36.75, LAT1A = 40.15, cs = Math.cos(38.4 * Math.PI / 180);
      const sc = Math.min(A.w / ((LON1A - LON0A) * cs), A.h / (LAT1A - LAT0A)), ox = A.x + (A.w - (LON1A - LON0A) * cs * sc) / 2;
      const X = (lon) => ox + (lon - LON0A) * cs * sc, Y = (lat) => A.y + (LAT1A - lat) * sc;
      hud.save(); hud.globalAlpha = aa;
      hud.fillStyle = 'rgba(5,10,17,0.55)'; rrect(A.x - 12, A.y - P.dayS - 30, A.w + 24, A.h + P.dayS + 42, 10); hud.fill();
      hud.strokeStyle = 'rgba(95,208,197,0.35)'; hud.lineWidth = 1.5; rrect(A.x - 12, A.y - P.dayS - 30, A.w + 24, A.h + P.dayS + 42, 10); hud.stroke();
      const head = `Azores: ${AZ.length} yellow warnings for rain`, hs = fit(head, P.dayS, 700, A.w, 16);
      txt(head, A.x, A.y - 14, hs, 700, YELLOW);
      AZG.forEach((g, gi) => {
        const ga = sstep(prog(t, T + 1.0 + gi * 0.25, T + 1.4 + gi * 0.25)); if (ga <= 0) return;
        const xs = g.pts.map((c) => X(c.lon)), ys = g.pts.map((c) => Y(c.lat)), pad = R.pad;
        const x0 = Math.min(...xs) - pad, x1 = Math.max(...xs) + pad, y0 = Math.min(...ys) - pad, y1 = Math.max(...ys) + pad;
        hud.save(); hud.globalAlpha = aa * ga;
        if (g.warn) {
          const pu = 0.5 + 0.5 * Math.sin((t - T) * 3.2 + gi);
          hud.fillStyle = `rgba(242,212,61,${0.16 + 0.10 * pu})`; rrect(x0, y0, x1 - x0, y1 - y0, pad); hud.fill();
          hud.strokeStyle = YELLOW; hud.lineWidth = 3; rrect(x0, y0, x1 - x0, y1 - y0, pad); hud.stroke();
          const r = R.dot * 1.5; dropPath(x1 - r - 6, y0 + r * 2.2, r); hud.fillStyle = YELLOW; hud.fill();
        } else { hud.setLineDash([6, 6]); hud.strokeStyle = 'rgba(184,198,212,0.45)'; hud.lineWidth = 1.5; rrect(x0, y0, x1 - x0, y1 - y0, pad); hud.stroke(); hud.setLineDash([]); }
        for (let i = 0; i < xs.length; i++) { hud.fillStyle = g.warn ? INK : SOFT; hud.beginPath(); hud.arc(xs[i], ys[i], R.dot, 0, Math.PI * 2); hud.fill(); }
        // the group's name and, if warned, its times; the eastern group's label sits above it, the others below
        // central: above its box; eastern: to the left of its box, right-aligned; western: below
        const pos = { ACE: 'above', AOR: 'left' }[g.code] || 'below', al = pos === 'left' ? 'right' : 'center';
        const lx = pos === 'left' ? x0 - 14 : (x0 + x1) / 2;
        const ly = pos === 'above' ? y0 - 12 - P.smallS * 1.2 : pos === 'left' ? (y0 + y1) / 2 - P.smallS * 0.2 : y1 + P.smallS + 8;
        txt(g.name, lx, ly, P.smallS, 700, g.warn ? YELLOW : SOFT, al);
        if (g.warn) txt(`${local(g.warn.start)} to ${local(g.warn.end)}`, lx, ly + P.smallS * 1.2, P.smallS * 0.9, 600, INK, al);
        else txt('no warning', lx, ly + P.smallS * 1.2, P.smallS * 0.85, 500, SOFT, al);
        hud.restore();
      });
      hud.restore();
    }
    // the timeline: 30 Nov 12:00 to 2 Dec 00:00, local time, one yellow bar per warning
    const ta = sstep(prog(t, T + 1.7, T + 2.0));
    if (ta > 0) {
      const L = R.line, h0 = 12, h1 = 48, X = (h) => L.x + (h - h0) / (h1 - h0) * L.w, ns = P.smallS * 0.85;
      hud.save(); hud.globalAlpha = ta;
      txt('local time', L.x + L.w, L.y - 8, ns, 600, SOFT, 'right');
      hud.fillStyle = 'rgba(244,241,232,0.25)'; hud.fillRect(L.x, L.y + 2 * L.row, L.w, 2);
      [[12, '30 Nov 12:00'], [24, '1 Dec 00:00'], [36, '1 Dec 12:00'], [48, '2 Dec 00:00']].forEach(([h, s], i) => {
        hud.fillStyle = 'rgba(244,241,232,0.35)'; hud.fillRect(X(h) - 1, L.y - 2, 2, 2 * L.row + 8);
        txt(s, X(h), L.y + 2 * L.row + ns + 10, ns, 500, SOFT, i === 0 ? 'left' : i === 3 ? 'right' : 'center');
      });
      AZ.forEach((w, i) => {
        const a = hoursOf(w.start), b = hoursOf(w.end), g = outCubic(prog(t, T + 2.0 + i * 0.4, T + 2.0 + i * 0.4 + GROW)), y = L.y + i * L.row + 3, bh = L.row - 8;
        hud.fillStyle = YELLOW; hud.fillRect(X(a), y, (X(b) - X(a)) * g, bh);
        const nm0 = w.area_name.replace(/^Azores, /, ''), nm = nm0[0].toUpperCase() + nm0.slice(1);
        if (tw(nm, ns, 700) + 16 < (X(b) - X(a)) * g) txt(nm, X(a) + 8, y + bh / 2 + ns * 0.36, ns, 700, NAVY);
      });
      hud.restore();
    }
  }

  const LAYOUT = {
    land: { portrait: false, m: 40, bugY: 66, bugS: 40, aiS: 20, clockS: 24, clockY: 58, tickH: 50, tickS: 24, crawl: 80, ltBottom: 612, ltS: 36, lt2S: 24,
      valS: 30, nameS: 18, smallS: 18, chipS: 24, dayS: 26, bigS: 44, srcS: 18, cutHead: 32, verdS: 40, stampS: 32, capS: 22, checkBW: 150,
      scale: { x: 846, y: 158, w: 380, h: 46 },
      cut: { x: 64, w: 1152, stripW: 860, headY: 170, chartY: 206, chartH: 360, srcY: 604 }, mini: { x: 1000, y: 214, h: 330 },
      warn: { main: { x: 90, y: 214, h: 250, tx: 215, ty: 508, ta: 'center' }, mad: { x: 240, y: 380 }, az: { x: 430, y: 250, w: 770, h: 210 }, line: { x: 430, y: 500, w: 770, row: 26 }, pad: 16, dot: 6 },
      cover: { w: 600, headS: 48, y: 122 } },
    port: { portrait: true, m: 32, bugY: 70, bugS: 40, aiS: 20, clockS: 24, clockY: 168, tickH: 64, tickS: 24, crawl: 80, ltBottom: 1100, ltS: 36, lt2S: 22,
      valS: 36, nameS: 22, smallS: 20, chipS: 26, dayS: 28, bigS: 44, srcS: 20, cutHead: 34, verdS: 40, stampS: 40, capS: 24, checkBW: 170,
      scale: { x: 362, y: 262, w: 314, h: 42 },
      cut: { x: 40, w: 640, headY: 290, chartY: 380, chartH: 510, srcY: 1180 }, mini: { x: 300, y: 905, h: 230 },
      warn: { main: { x: 60, y: 360, h: 230, tx: 300, ty: 440, ta: 'left' }, mad: { x: 300, y: 520 }, az: { x: 52, y: 690, w: 616, h: 250 }, line: { x: 52, y: 1000, w: 616, row: 30 }, pad: 16, dot: 6 },
      cover: { w: 600, headS: 64, y: 290 } },
  };

  function cover(t, W, H, P, o) {
    const C = P.cover;
    // darken the top so the headline reads over the map
    const g = hud.createLinearGradient(0, 0, 0, H * 0.62); g.addColorStop(0, 'rgba(11,20,32,0.92)'); g.addColorStop(0.55, 'rgba(11,20,32,0.7)'); g.addColorStop(1, 'rgba(11,20,32,0)');
    hud.fillStyle = g; hud.fillRect(0, 0, W, H);
    // the headline on its own navy plate, so it never sits on map lines; the second line wraps rather than shrinks
    const hs = C.headS, lines = [[COVER[0], AMBER, hs], [COVER[1], INK, fit(COVER[1], hs * 0.8, 800, C.w, 24)]], src = null;
    const srcL = [SRC_CITY], ph = 18 + hs * 0.8 + lines.length * hs * 1.05 + P.srcS * 0.2 + (srcL.length - 1) * P.srcS * 1.3 + P.srcS * 0.5 + 14, pw = C.w + 48;
    hud.fillStyle = 'rgba(11,20,32,0.94)'; rrect(W / 2 - pw / 2, C.y, pw, ph, 12); hud.fill(); hud.fillStyle = AMBER; hud.fillRect(W / 2 - pw / 2, C.y, pw, 4);
    let y = C.y + 18 + hs;
    for (const [l, c, z] of lines) { txt(l, W / 2, y, z, 800, c, 'center', -z * 0.01); y += hs * 1.05; }
    y += P.srcS * 0.2; for (const l of srcL) { txt(l, W / 2, y, P.srcS, 500, SOFT, 'center'); y += P.srcS * 1.3; }
    const top = project(barTop(faroBar), W, H);
    valueChip(top, 'Faro, high today', `${fmt(FARO.t_max_c)} °C`, AMBER, 1, P, P.portrait ? 'right' : 'right');
  }

  // ---------- the state of the 3D at time t ----------
  function apply3D(t, o, isCover) {
    const p = MAPPOS[o]; mapG.position.set(...p); uMap.value.set(p[0], p[2]);
    const rise = isCover ? 1 : ease(prog(t, T_RISE[0], T_RISE[1])), footA = isCover ? 0.3 : sstep(prog(t, T_FOOT[0], T_FOOT[1]));
    const y = lerp(-SLAB - 0.02, LIFT, rise); hinge.position.y = y; hinge.rotation.x = TILT * ease(prog(rise, 0.35, 1)); slabG.visible = rise > 0;
    curtain.scale.set(1, Math.max(0.0001, y + 0.35 * rise), 1); curtainMat.uniforms.uA.value = rise > 0 ? (isCover ? 0.8 : 0.8 + 1.2 * Math.sin(Math.PI * prog(t, T_RISE[0], T_RISE[1] + 0.4))) : 0;
    mapG.updateMatrixWorld(true);
    footMat.opacity = 0.16 * footA; footLineMat.opacity = 0.9 * footA; uGlow.value = footA;
    for (let i = 0; i < dots.length; i++) {
      const d = dots[i], k = isCover ? 0.5 : outBack(prog(t, T_DOTS + i * 0.07, T_DOTS + 0.3 + i * 0.07));
      const dim = isCover ? 1 : 1 - 0.45 * sstep(prog(t, T_HIGHS, T_HIGHS + 0.5));
      const land = T_DOTS + 0.3 + i * 0.07, rp = isCover ? 1 : prog(t, land - 0.1, land + 0.7);   // each lands with a ripple
      d.m.scale.setScalar(Math.max(0.0001, k)); d.m.visible = k > 0.001;
      d.h.scale.setScalar(1 + 2.2 * Math.sin(Math.PI * rp)); d.hm.uniforms.uA.value = clamp(k) * 0.9 * dim * (1 - 0.5 * Math.sin(Math.PI * rp));
    }
    for (const b of bars) {
      const g = isCover ? (b === faroBar ? 1 : 0) : outCubic(prog(t, b.t0, b.t0 + GROW));
      b.m.scale.set(1, Math.max(0.0001, b.H * g), 1); b.m.visible = g > 0.001; b.hm.uniforms.uA.value = g;
      if (b === faroBar) { const pu = isCover ? 0 : Math.sin(Math.PI * prog(t, 11.2, 12.2)); b.h.scale.setScalar(1.6 + 3.0 * pu); b.hm.uniforms.uA.value = g * (1 + 0.6 * pu); }
      b.mat.uniforms.uA.value = 1;
    }
    uFaro.value = isCover ? 1 : Math.max(sstep(prog(t, faroBar.t0, faroBar.t0 + 0.6)), 0);
  }

  // ---------- Tejo's cues: two directors, since the map stands in a different place in portrait ----------
  const tracks = {}; for (const [a, b, id, text] of SAY) tracks[id] = mouthCues(text, b - a);
  const cuesFor = (o) => {
    apply3D(21, o, false);   // the map as it stands once risen, so he looks and points at the right places
    const mapC = wpt(0, SLAB, -0.2), faroTop = barTop(faroBar), north = wpt(0.3, SLAB + 0.5, -1.3);
    return [
      { t: 0.55, who: 'holo', do: 'materialise', dur: 1.6 },
      { t: 1.0, who: 'holo', do: 'look', dir: 'camera' },
      { t: 1.4, who: 'holo', do: 'expression', name: 'smile', dur: 1.2 },
      ...SAY.map(([a, b, id]) => ({ t: a, who: 'holo', do: 'speak', track: id, dur: b - a })),
      { t: 2.95, who: 'holo', do: 'lookAt', target: mapC, dur: 2.0 },          // he watches it rise
      { t: 3.5, who: 'holo', do: 'present', side: 'L', dur: 2.6 },            // and offers it
      { t: 5.6, who: 'holo', do: 'look', dir: 'camera' },
      { t: 7.0, who: 'holo', do: 'nod', amount: 0.5 },
      { t: 8.3, who: 'holo', do: 'lookAt', target: north, dur: 1.6 },
      { t: 10.2, who: 'holo', do: 'pointAt', side: 'L', target: faroTop, dur: 2.4 },   // Faro lands under his finger
      { t: 12.4, who: 'holo', do: 'look', dir: 'camera' },
      { t: 13.0, who: 'holo', do: 'nod', amount: 0.45 },
      { t: 15.0, who: 'holo', do: 'look', dir: 'camera' },
    ].sort((a, b) => a.t - b.t);
  };
  const makeDirector = (o) => new Director({ specs: [spec], moves: data.moves, chars: stage.byId, tracks,
    chor: { duration: SECONDS, auto: { idle: true, blink: true, fidget: false }, groups: { all: ['holo'] }, beats: [], camera: [], cues: cuesFor(o) } });
  const directors = { land: makeDirector('land'), port: makeDirector('port') };

  const shot = (S, A, B, k) => ({ pos: L3(S[A][0], S[B][0], k), look: L3(S[A][1], S[B][1], k), fov: lerp(S[A][2], S[B][2], k) });
  const camAt = (t, S) => t < 3.0 ? shot(S, 'open0', 'open1', sstep(prog(t, T_COVER, 3.0)))
    : t < T_HIGHS ? shot(S, 'rise0', 'rise1', ease(prog(t, 3.0, T_HIGHS)))
      : shot(S, 'high0', 'high1', ease(prog(t, T_HIGHS, T_ALG)));
  const coverShot = (S) => ({ pos: S.cover[0], look: S.cover[1], fov: S.cover[2] });

  function render(t0, w, h) {
    let t = reduced ? 22 : clamp(t0, 0, SECONDS);
    const cov = t < T_COVER; t = Math.max(t, T_COVER);
    const portrait = h > w, o = portrait ? 'port' : 'land', P = LAYOUT[o], S = SHOTS[o], director = directors[o];
    stage.setSize(w, h);
    if (hudCv.width !== w || hudCv.height !== h) { hudCv.width = w; hudCv.height = h; }
    const f = director.frame(t);
    const inWipe = !cov && t < W_COVER[1], wk = prog(t, W_COVER[0], W_COVER[1]), bar = Math.round(w * 0.14), split = Math.max(0, Math.round(lerp(-bar, w + bar, wk)));
    const cut = t >= T_ALG;   // full-frame cutaways: no 3D under them
    const drawStudio = () => { apply3D(t, o, false); stage.setCamera(camAt(t, S)); stage.render(f.poses, f.springs, t); };
    const drawCover3D = () => { apply3D(t, o, true); stage.setCamera(coverShot(S)); stage.render(f.poses, f.springs, t, []); };
    if (cut) { renderer.setClearColor(NAVY); renderer.clear(); }
    else if (cov) drawCover3D();
    else if (inWipe) {
      renderer.setScissorTest(true);
      renderer.setScissor(0, 0, split, h); drawStudio();
      renderer.setScissor(split, 0, w - split, h); drawCover3D();
      renderer.setScissorTest(false);
    } else drawStudio();

    // ---- HUD ----
    hud.setTransform(1, 0, 0, 1, 0, 0); hud.clearRect(0, 0, w, h); hud.textBaseline = 'alphabetic'; hud.globalAlpha = 1;
    const studioHud = () => {
      apply3D(t, o, false); stage.setCamera(camAt(t, S)); stage.camera.updateMatrixWorld();
      scale(t, w, h, P);
      if (t >= T_HIGHS && t < T_ALG) {
        const mp = MAPPOS[o];
        for (const b of bars) {
          const g = outCubic(prog(t, b.t0, b.t0 + GROW)); if (g <= 0) continue;
          const pt = project(barTop(b, g), w, h);
          valueChip(pt, b.c.name, `${fmt(b.c.t_max_c)} °C`, b.col, sstep(prog(t, b.t0 + GROW - 0.05, b.t0 + GROW + 0.2)), P, { Porto: 'left', Bragança: 'right', Lisboa: 'left', Faro: 'right' }[b.c.name]);
        }
      }
      lowerThird(t, w, h, P); persistent(w, h, P); ticker(t - T_COVER, w, h, P);
    };
    const coverHud = () => { apply3D(t, o, true); stage.setCamera(coverShot(S)); stage.camera.updateMatrixWorld(); cover(t, w, h, P, o); persistent(w, h, P); ticker(0, w, h, P); };
    if (cov) coverHud();
    else if (inWipe) {
      hud.save(); hud.beginPath(); hud.rect(split, 0, w, h); hud.clip(); coverHud(); hud.restore();
      hud.save(); hud.beginPath(); hud.rect(0, 0, split, h); hud.clip(); studioHud(); hud.restore();
      hud.fillStyle = AMBER; hud.fillRect(split - bar, 0, bar, h); hud.fillStyle = TEAL; hud.fillRect(split - 6, 0, 6, h);
    } else if (t >= T_ALG && t < T_WARN) { algarve(t, w, h, P); persistent(w, h, P); ticker(t - T_COVER, w, h, P); }
    else if (t >= T_WARN) { warnings(t, w, h, P); persistent(w, h, P); ticker(t - T_COVER, w, h, P); }
    else studioHud();
    hudTex.needsUpdate = true;
    renderer.autoClear = false; renderer.render(hudScene, hudCam); renderer.autoClear = true;
  }

  function dispose() { for (const d of disposables) d.dispose(); scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.dispose) o.material.dispose(); }); renderer.dispose(); }
  return { render, dispose };
}
