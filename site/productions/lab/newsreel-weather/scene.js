// The data wall, mock-up 2 of the PrompTugal.news newsreel (setting B): the weather report, 24 seconds. v0.1.
// [0,0.5] the cover, held still: "Faro 20.6 °C. London: no fresh forecast today" over the map, Faro's bar lit amber.
// [0.5,0.8] the house wipe. [0.8,3] the open: Tejo (the library's hologram) builds from his projector and opens; the
// outline of mainland Portugal glows on the studio floor. [3,8] the map rises out of the floor as a projected slab;
// the 18 district capitals light up in their IPMA warning colour, all green today, and the four-step scale shows
// that nothing is above green. [8,14] today's highs: bars grow out of the map from north to south, Bragança, Porto,
// Lisboa, then Faro in amber, each value landing on its bar. [14,18] cutaway: Faro's next three days, a strip.
// [18,20.2] the London check is tried: a line leaves Faro's bar for London and stops halfway, because the London
// file is from yesterday. [20.2,24] cutaway: the check as a visible state: no verdict today, the London frame empty.
// Every figure comes from ./data.js and shows its source and read time. Uses the PrompTugal.news presenters library
// 0.1.0 (../newsreel-desk/presenters-0.1.0, Apache-2.0) driving its Stage and Director on the lab's canvas.
// A lab scene component (see ../harness.js). render(t) is a pure function of t. Apache-2.0.

import { Stage, Director, loadData } from '../newsreel-desk/presenters-0.1.0/presenters.js';
import { DATA } from './data.js';

const CF = DATA.ipma_city_forecasts, WARN = DATA.ipma_warnings, LON = DATA.london, F3 = DATA.faro_three_days;
export const meta = {
  id: 'newsreel-weather',
  title: 'PrompTugal.news, the data wall: the weather and the London check',
  beat: 'Faro is at 20.6 °C today, there are no weather warnings in Portugal, and the London check gives no verdict because the London forecast is a day old: a hologram presenter stands beside a 3D Portugal that rises from the floor, the highs grow out of it, and the check against London stops halfway because the London forecast is from yesterday.',
  seconds: 24,
  sources: [
    { title: 'IPMA city forecasts via data.promptugal.news (ipma-city-forecasts, read 29 Nov 2026 07:08 UTC)', url: CF.source },
    { title: 'IPMA warnings via data.promptugal.news (ipma-warnings, read 29 Nov 2026 07:10 UTC)', url: WARN.source },
    { title: 'Open-Meteo London via data.promptugal.news (open-meteo-london, read 28 Nov 2026 07:11 UTC, stale)', url: LON.source },
    { title: 'Mainland Portugal outline: Natural Earth 1:50m (public domain) via world-atlas 2.0.2', url: 'https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json' },
    { title: 'PrompTugal.news feed (the ticker headlines)', url: 'https://promptugal.news/feed.xml' },
    { title: 'PrompTugal.news presenters library 0.1.0', url: 'https://bulletins.promptugal.news/lib/presenters/' },
  ],
};

const NAVY = '#0b1420', NAVY2 = '#12263a', INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5', SOFT = '#b8c6d4';
const LONDON = '#9fb3c8', GREEN = '#4fd17a';
const IPMA_LEVELS = [['green', GREEN], ['yellow', '#f2d43d'], ['orange', '#f08a24'], ['red', '#e2483d']];
const FONT = 'Inter, system-ui, "Roboto Condensed", "Arial Narrow", sans-serif';

const AI_LABEL = 'synthetic presenter, made by code, no real person · voice made by AI';
const CLOCK = 'LISBON 13:00 · LONDON 13:00';
const COVER = ['Faro 20.6 °C.', 'London: no fresh forecast today'];
// the ticker: dated headlines from the PrompTugal.news feed (sources.md), none of them read in this piece
const TICK = [['26 Nov', 'London Tube drivers strike: dates, closures and the dispute'],
  ['29 Nov', "Portugal's AI gigafactory plan and where the EU call stands"],
  ['26 Nov', 'COCUS sells Porto-region engineering hubs to firms setting up in Portugal'],
  ['23 Nov', 'AI use in Portugal jumps in 2026, for people and companies']];

// read times, as the data says them
const hhmm = (iso) => { const [, mo, d, hh, mi] = iso.match(/^\d{4}-(\d\d)-(\d\d)T(\d\d):(\d\d)/); return `${+d} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+mo - 1]} ${hh}:${mi} UTC`; };
const SRC_CITY = `IPMA, read ${hhmm(CF.data_read_at)}`;      // 29 Nov 07:08 UTC
const SRC_WARN = `IPMA, read ${hhmm(WARN.data_read_at)}`;    // 29 Nov 07:10 UTC
const SRC_LON = `Open-Meteo, read ${hhmm(LON.data_read_at)}`; // 28 Nov 07:11 UTC
const STALE = `London: our latest forecast is from yesterday, ${hhmm(LON.data_read_at).replace(/^\d+ \w+ /, '')}`;
const CREDIT = 'Weather data by Open-Meteo.com · IPMA';

// the figures
const city = (n) => CF.today.find((c) => c.name === n);
const DISTRICTS = ['Viana do Castelo', 'Braga', 'Vila Real', 'Bragança', 'Porto', 'Aveiro', 'Viseu', 'Guarda', 'Coimbra', 'Castelo Branco', 'Leiria', 'Santarém', 'Portalegre', 'Lisboa', 'Setúbal', 'Évora', 'Beja', 'Faro'].map(city);
const fmt = (v) => (Number.isInteger(v) ? v.toFixed(1) : String(v));
// the highs, north to south, so the bars climb as they go: the last and tallest is Faro
const HIGHS = [['Bragança', TEAL, 8.4], ['Porto', TEAL, 9.05], ['Lisboa', TEAL, 9.7], ['Faro', AMBER, 10.35]].map(([n, col, t0]) => ({ c: city(n), col, t0 }));
const FARO = city('Faro');
const DAYS = F3.days.map((d, i) => ({ ...d, label: ['Sun 29 Nov', 'Mon 30 Nov', 'Tue 1 Dec'][i] }));

// timings, seconds
const T_COVER = 0.5, W_COVER = [0.5, 0.8], T_FOOT = [2.4, 3.3], T_RISE = [3.2, 5.0], T_DOTS = 5.0, T_LEG = 5.9;
const T_HIGHS = 8.0, T_ALG = 14.0, T_CHECK = 18.0, T_ARC = [18.5, 19.25], T_VERD = 20.2, SECONDS = 24;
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
  // the journalist's weather script, 29 Nov (screen shows the exact figures; the voice rounds them)
  [1.05, 2.95, 'w1', 'The weather, from IPMA.'],
  [3.4, 7.6, 'w2', 'No warnings anywhere in Portugal today.'],
  [8.3, 13.9, 'w3', "Today's highs: Bragança fifteen, Porto sixteen and a half, where rain is all but certain, Lisbon eighteen, and Faro almost twenty-one, with little chance of rain."],
  [14.3, 17.7, 'w4', 'Faro stays near eighteen for the next two days.'],
  [18.3, 23.0, 'w5', 'And the London check? No verdict today: our London forecast is a day old.'],
];

// ---- the map's geometry: equirectangular with the cos(39.6°) correction, in stage units ----
const LON0 = -7.85, LAT0 = 39.6, KM = 0.56, CS = Math.cos(39.6 * Math.PI / 180);
const mx = (lon) => (lon - LON0) * CS * KM, mn = (lat) => (lat - LAT0) * KM;   // x east, "north" (local z = -north)
const SLAB = 0.07, LIFT = 0.42, TILT = 18 * Math.PI / 180;  // a slightly extruded slab, projected up and tilted to the camera
const ZS = -mn(36.96);   // the south coast, the hinge it tilts on (local z)
const BAR_K = 0.052, BAR_W = 0.12;
const LONDON_AT = [1.45, -1.05];  // the London pad, off the map, beside it (not to scale)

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
    chk0: [[0.35, 3.4, 4.8], [0.75, 0.5, -1.15], 42], chk1: [[0.4, 3.3, 4.5], [0.78, 0.52, -1.15], 42],
  },
  port: {
    cover: [[-0.15, 3.6, 4.2], [-0.1, 1.3, -1.6], 56],
    open0: [[-0.8, 1.9, 6.2], [-0.7, 1.15, -0.8], 50], open1: [[-0.75, 2.0, 5.7], [-0.6, 1.1, -0.8], 50],
    rise0: [[-0.75, 2.7, 6.0], [-0.65, 1.0, -1.2], 52], rise1: [[-0.65, 3.5, 5.3], [-0.55, 0.95, -1.3], 52],
    high0: [[-0.6, 3.9, 4.8], [-0.5, 1.0, -1.5], 54], high1: [[-0.55, 3.8, 4.5], [-0.45, 1.0, -1.5], 54],
    chk0: [[-0.1, 3.8, 4.9], [0.0, 0.85, -1.6], 56], chk1: [[-0.05, 3.7, 4.6], [0.05, 0.85, -1.6], 56],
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

  // London: a pad beside the map, in its cool grey-blue, a dashed ring: the file it would read is from yesterday
  const padG = new THREE.Group(); mapG.add(padG); padG.position.set(LONDON_AT[0], 0, LONDON_AT[1]);
  const padMat = keep(new THREE.MeshBasicMaterial({ color: LONDON, transparent: true, opacity: 0.0 }));
  const pad = new THREE.Mesh(keep(new THREE.CylinderGeometry(0.2, 0.2, 0.025, 40)), padMat); padG.add(pad);
  const dashPts = []; for (let i = 0; i < 24; i++) { const a0 = (i / 24) * Math.PI * 2, a1 = a0 + Math.PI / 24; dashPts.push(new THREE.Vector3(Math.cos(a0) * 0.3, 0, Math.sin(a0) * 0.3), new THREE.Vector3(Math.cos(a1) * 0.3, 0, Math.sin(a1) * 0.3)); }
  const dashMat = keep(new THREE.LineBasicMaterial({ color: LONDON, transparent: true, opacity: 0 }));
  const dash = new THREE.LineSegments(keep(new THREE.BufferGeometry().setFromPoints(dashPts)), dashMat); dash.position.y = 0.02; padG.add(dash);
  const padCol = keep(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uA: { value: 0 } },
    vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform float uA; varying vec2 vU; void main(){ float a = pow(1.0 - vU.y, 2.0) * 0.45 * uA * (0.7 + 0.3 * step(0.5, fract(vU.y * 14.0))); gl_FragColor = vec4(vec3(0.62, 0.70, 0.78) * a, 1.0); }' }));
  const padBeam = new THREE.Mesh(keep(new THREE.CylinderGeometry(0.2, 0.2, 0.95, 40, 1, true)), padCol); padBeam.position.y = -0.95 / 2; padG.add(padBeam);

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
    [1.2, 3.05, 'Weather: Portugal and London', '29 Nov · IPMA and Open-Meteo, via data.promptugal.news'],
    [3.6, 7.9, 'No weather warnings in Portugal', `IPMA: all ${WARN.areas} areas green · read ${hhmm(WARN.data_read_at)}`],
    [8.6, 13.9, "Today's highs", SRC_CITY],
    [18.35, 20.15, 'The London check', STALE],
  ];
  function lowerThird(t, W, H, P) {
    for (const [a, b, title, sub] of LTS) {
      const k = ease(prog(t, a, a + 0.3)) * (1 - ease(prog(t, b - 0.25, b))); if (k <= 0) continue;
      const x = P.m, yb = P.ltBottom, h1 = P.ltS * 1.5, h2 = P.lt2S * 1.75, avail = W - 2 * P.m, tag = 'Weather';
      const ts = fit(title, P.ltS, 700, avail - 160, 34), ss = fit(sub, P.lt2S, 500, avail - 40, 18);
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
    txt(value, x + w / 2, y + ns + vs + 6, vs, 800, col === LONDON ? LONDON : INK, 'center');
    hud.restore();
  }

  // the IPMA scale: four steps, only green lit, a tick on it: "nothing above green" as a picture
  function scale(t, W, H, P) {
    const a = sstep(prog(t, T_LEG, T_LEG + 0.4)) * (1 - sstep(prog(t, T_HIGHS - 0.3, T_HIGHS))); if (a <= 0) return;
    const R = P.scale, sw = (R.w - 3 * 8) / 4;
    hud.save(); hud.globalAlpha = a;
    hud.fillStyle = 'rgba(5,10,17,0.82)'; rrect(R.x - 14, R.y - P.smallS - 20, R.w + 28, R.h + P.smallS * 2 + 44, 8); hud.fill();
    txt('IPMA warning level, now', R.x, R.y - 10, P.smallS + 2, 700, INK);
    IPMA_LEVELS.forEach(([n, col], i) => {
      const x = R.x + i * (sw + 8), lit = i === 0, kk = outBack(prog(t, T_LEG + 0.2 + i * 0.12, T_LEG + 0.5 + i * 0.12));
      hud.globalAlpha = a * clamp(kk);
      if (lit) { hud.fillStyle = col; rrect(x, R.y, sw, R.h, 5); hud.fill(); txt(n, x + sw / 2, R.y + R.h / 2 + P.smallS * 0.36, P.smallS, 800, NAVY, 'center'); }
      else { hud.strokeStyle = col; hud.globalAlpha = a * clamp(kk) * 0.7; hud.lineWidth = 2; rrect(x + 1, R.y + 1, sw - 2, R.h - 2, 5); hud.stroke(); txt(n, x + sw / 2, R.y + R.h / 2 + P.smallS * 0.36, P.smallS, 600, col, 'center'); }
    });
    hud.globalAlpha = a * sstep(prog(t, T_LEG + 0.9, T_LEG + 1.3));
    txt(`${WARN.active} warnings in force · ${WARN.areas} areas`, R.x, R.y + R.h + P.smallS + 10, P.smallS, 600, INK);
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

  // The London check as a picture: two columns, one per place. Today London's file is past its stale-after time, so its
  // column is an empty dashed frame that says NO VERDICT. On a day both files are fresh, the same layout draws London as a
  // solid bar with its high (data.london.days[0]) and the headline carries the one-word verdict; that path is here, unused today.
  function verdict(t, W, H, P) {
    const k = sstep(prog(t, T_VERD, T_VERD + 0.35)), fresh = !LON.stale_when_read;
    cutawayFrame(W, H, P, 'The London check: no verdict today.', `The rule: skip the check, visibly, when either side is past its stale-after time. · ${CREDIT}`, k);
    const R = P.check, a1 = sstep(prog(t, T_VERD + 0.3, T_VERD + 0.6)), a2 = sstep(prog(t, T_VERD + 0.7, T_VERD + 1.0));
    const col = (x, w, a, name, colr, val, cap, src, solid, g, stamp) => {
      hud.save(); hud.globalAlpha = a;
      txt(name, x + w / 2, R.y + P.dayS, P.dayS, 700, colr, 'center');
      const base = R.y + R.h, bw = Math.min(w * 0.42, P.checkBW), top = R.y + P.dayS + P.bigS + 26;
      hud.fillStyle = 'rgba(244,241,232,0.25)'; hud.fillRect(x + 10, base, w - 20, 2);
      if (solid) {
        const bh = (base - top) * g; hud.fillStyle = colr; hud.fillRect(x + w / 2 - bw / 2, base - bh, bw, bh);
        if (g >= 0.999) txt(val, x + w / 2, base - bh - 12, P.bigS, 800, INK, 'center');
      } else {
        // the stale side: an empty dashed frame, and the state written inside it
        hud.fillStyle = 'rgba(159,179,200,0.10)'; hud.fillRect(x + w / 2 - bw / 2, top, bw, base - top);
        hud.save(); hud.setLineDash([12, 9]); hud.lineDashOffset = -t * 10; hud.strokeStyle = colr; hud.lineWidth = 3; hud.strokeRect(x + w / 2 - bw / 2, top, bw, base - top); hud.restore();
        const sa = outBack(prog(t, T_VERD + 1.2, T_VERD + 1.55)), fs = fit(stamp, P.stampS, 800, base - top - 24, 24);
        hud.save(); hud.globalAlpha = a * clamp(sa); hud.translate(x + w / 2, (top + base) / 2); hud.rotate(-Math.PI / 2); hud.scale(lerp(1.25, 1, clamp(sa)), lerp(1.25, 1, clamp(sa)));
        txt(stamp, 0, fs * 0.36, fs, 800, INK, 'center', 1.5); hud.restore();
      }
      let cy = base + P.srcS + 14;
      for (const l of wrapT(cap, P.capS, 700, w - 16)) { txt(l, x + w / 2, cy, P.capS, 700, solid ? INK : colr, 'center'); cy += P.capS * 1.2; }
      cy += P.srcS * 0.2 - P.capS * 0.2 + 8;
      txt(src, x + w / 2, cy, P.srcS, 500, SOFT, 'center');
      hud.restore();
    };
    const w = (R.w - R.gap) / 2;
    col(R.x, w, a1, 'Faro', AMBER, `${fmt(FARO.t_max_c)} °C`, 'High today', SRC_CITY, true, outCubic(prog(t, T_VERD + 0.45, T_VERD + 0.45 + GROW)));
    const L0 = LON.days[0];
    col(R.x + w + R.gap, w, a2, 'London', LONDON, `${fmt(L0.temperature_max_c)} °C`, fresh ? 'High today' : 'Our London forecast is a day old.', SRC_LON,
      fresh, fresh ? outCubic(prog(t, T_VERD + 0.85, T_VERD + 0.85 + GROW)) * (L0.temperature_max_c / FARO.t_max_c) : 0, 'NO VERDICT');
  }

  // the check, tried in 3D: a line leaves the top of Faro's bar for London and stops halfway
  function arc(t, W, H, P, o) {
    const p = MAPPOS[o], f0 = barTop(faroBar), f1 = [p[0] + LONDON_AT[0], p[1] + 1.0, p[2] + LONDON_AT[1]];
    const at = (u) => { const q = L3(f0, f1, u); q[1] += Math.sin(Math.PI * u) * 0.75; return project(q, W, H); };
    const g = ease(prog(t, T_ARC[0], T_ARC[1])), stop = 0.5;
    hud.save(); hud.lineCap = 'round';
    // the half that would have reached London: faint, dashed
    if (t > T_ARC[1]) { const a = sstep(prog(t, T_ARC[1], T_ARC[1] + 0.4)); hud.globalAlpha = a * 0.75; hud.setLineDash([8, 9]); hud.strokeStyle = LONDON; hud.lineWidth = 3; hud.beginPath(); for (let i = 0; i <= 30; i++) { const q = at(stop + (1 - stop) * i / 30); i ? hud.lineTo(...q) : hud.moveTo(...q); } hud.stroke(); hud.setLineDash([]); }
    hud.globalAlpha = 1; hud.strokeStyle = AMBER; hud.lineWidth = 5; hud.beginPath();
    for (let i = 0; i <= 40; i++) { const u = stop * g * i / 40, q = at(u); i ? hud.lineTo(...q) : hud.moveTo(...q); } hud.stroke();
    if (t > T_ARC[1]) {
      const m = at(stop), a = outBack(prog(t, T_ARC[1], T_ARC[1] + 0.35)), s = 'no verdict', fs = P.chipS, cw = tw(s, fs, 800) + fs * 1.3, ch = fs * 1.6;
      hud.globalAlpha = clamp(a); hud.fillStyle = NAVY; rrect(m[0] - cw / 2, m[1] - ch / 2, cw, ch, ch / 2); hud.fill(); hud.strokeStyle = LONDON; hud.lineWidth = 3; hud.stroke();
      txt(s, m[0], m[1] + fs * 0.36, fs, 800, INK, 'center');
    }
    hud.restore();
  }

  const LAYOUT = {
    land: { portrait: false, m: 40, bugY: 66, bugS: 40, aiS: 20, clockS: 24, clockY: 58, tickH: 50, tickS: 24, crawl: 80, ltBottom: 612, ltS: 36, lt2S: 24,
      valS: 30, nameS: 18, smallS: 18, chipS: 24, dayS: 26, bigS: 44, srcS: 18, cutHead: 32, verdS: 40, stampS: 32, capS: 22, checkBW: 150,
      scale: { x: 846, y: 158, w: 380, h: 46 },
      cut: { x: 64, w: 1152, stripW: 860, headY: 170, chartY: 206, chartH: 360, srcY: 604 }, mini: { x: 1000, y: 214, h: 330 },
      check: { x: 140, y: 196, w: 1000, h: 316, gap: 120 },
      cover: { w: 540, headS: 48, y: 122 } },
    port: { portrait: true, m: 32, bugY: 70, bugS: 40, aiS: 20, clockS: 24, clockY: 168, tickH: 64, tickS: 24, crawl: 80, ltBottom: 1100, ltS: 36, lt2S: 22,
      valS: 36, nameS: 22, smallS: 20, chipS: 26, dayS: 28, bigS: 44, srcS: 20, cutHead: 34, verdS: 40, stampS: 40, capS: 24, checkBW: 170,
      scale: { x: 380, y: 262, w: 300, h: 42 },
      cut: { x: 40, w: 640, headY: 290, chartY: 380, chartH: 510, srcY: 1180 }, mini: { x: 300, y: 905, h: 230 },
      check: { x: 40, y: 400, w: 640, h: 520, gap: 40 },
      cover: { w: 600, headS: 64, y: 290 } },
  };

  function cover(t, W, H, P, o) {
    const C = P.cover;
    // darken the top so the headline reads over the map
    const g = hud.createLinearGradient(0, 0, 0, H * 0.62); g.addColorStop(0, 'rgba(11,20,32,0.92)'); g.addColorStop(0.55, 'rgba(11,20,32,0.7)'); g.addColorStop(1, 'rgba(11,20,32,0)');
    hud.fillStyle = g; hud.fillRect(0, 0, W, H);
    // the headline on its own navy plate, so it never sits on map lines; the second line wraps rather than shrinks
    const hs = C.headS, lines = [[COVER[0], AMBER], ...wrapT(COVER[1], hs, 800, C.w).map((l) => [l, INK])], src = null;
    const srcL = [`Faro: ${SRC_CITY}`, `London: ${SRC_LON}, a day old`], ph = 18 + hs + (lines.length - 1) * hs * 1.1 + hs * 0.1 + P.srcS * 0.2 + srcL.length * P.srcS * 1.3 + 8, pw = C.w + 48;
    hud.fillStyle = 'rgba(11,20,32,0.94)'; rrect(W / 2 - pw / 2, C.y, pw, ph, 12); hud.fill(); hud.fillStyle = AMBER; hud.fillRect(W / 2 - pw / 2, C.y, pw, 4);
    let y = C.y + 18 + hs;
    for (const [l, c] of lines) { txt(l, W / 2, y, hs, 800, c, 'center', -hs * 0.01); y += hs * 1.1; }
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
      const fade = isCover ? 1 : (b === faroBar ? 1 : 1 - 0.6 * sstep(prog(t, T_CHECK, T_CHECK + 0.5)));
      b.mat.uniforms.uA.value = fade;
    }
    uFaro.value = isCover ? 1 : Math.max(sstep(prog(t, faroBar.t0, faroBar.t0 + 0.6)), 0);
    const la = isCover ? 0 : sstep(prog(t, T_CHECK + 0.1, T_CHECK + 0.5));
    padMat.opacity = 0.55 * la; dashMat.opacity = la; padCol.uniforms.uA.value = la; padG.position.y = 0.95; padG.visible = la > 0;
  }

  // ---------- Tejo's cues: two directors, since the map stands in a different place in portrait ----------
  const tracks = {}; for (const [a, b, id, text] of SAY) tracks[id] = mouthCues(text, b - a);
  const W3 = (o, lx, ly, lz) => { const p = MAPPOS[o]; return [p[0] + lx, p[1] + ly, p[2] + lz]; };
  const cuesFor = (o) => {
    apply3D(21, o, false);   // the map as it stands once risen, so he looks and points at the right places
    const mapC = wpt(0, SLAB, -0.2), faroTop = barTop(faroBar), lonPad = W3(o, LONDON_AT[0], 1.1, LONDON_AT[1]), north = wpt(0.3, SLAB + 0.5, -1.3);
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
      { t: 18.2, who: 'holo', do: 'lookAt', target: lonPad, dur: 1.6 },
      { t: 19.6, who: 'holo', do: 'look', dir: 'camera' },
      { t: 20.3, who: 'holo', do: 'openPalms', dur: 1.8 },
      { t: 22.9, who: 'holo', do: 'nod', amount: 0.6 },
    ].sort((a, b) => a.t - b.t);
  };
  const makeDirector = (o) => new Director({ specs: [spec], moves: data.moves, chars: stage.byId, tracks,
    chor: { duration: SECONDS, auto: { idle: true, blink: true, fidget: false }, groups: { all: ['holo'] }, beats: [], camera: [], cues: cuesFor(o) } });
  const directors = { land: makeDirector('land'), port: makeDirector('port') };

  const shot = (S, A, B, k) => ({ pos: L3(S[A][0], S[B][0], k), look: L3(S[A][1], S[B][1], k), fov: lerp(S[A][2], S[B][2], k) });
  const camAt = (t, S) => t < 3.0 ? shot(S, 'open0', 'open1', sstep(prog(t, T_COVER, 3.0)))
    : t < T_HIGHS ? shot(S, 'rise0', 'rise1', ease(prog(t, 3.0, T_HIGHS)))
      : t < T_CHECK ? shot(S, 'high0', 'high1', ease(prog(t, T_HIGHS, T_ALG)))
        : shot(S, 'chk0', 'chk1', ease(prog(t, T_CHECK, SECONDS)));
  const coverShot = (S) => ({ pos: S.cover[0], look: S.cover[1], fov: S.cover[2] });

  function render(t0, w, h) {
    let t = reduced ? 22 : clamp(t0, 0, SECONDS);
    const cov = t < T_COVER; t = Math.max(t, T_COVER);
    const portrait = h > w, o = portrait ? 'port' : 'land', P = LAYOUT[o], S = SHOTS[o], director = directors[o];
    stage.setSize(w, h);
    if (hudCv.width !== w || hudCv.height !== h) { hudCv.width = w; hudCv.height = h; }
    const f = director.frame(t);
    const inWipe = !cov && t < W_COVER[1], wk = prog(t, W_COVER[0], W_COVER[1]), bar = Math.round(w * 0.14), split = Math.max(0, Math.round(lerp(-bar, w + bar, wk)));
    const cut = (t >= T_ALG && t < T_CHECK) || t >= T_VERD;   // full-frame cutaways: no 3D under them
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
      if (t >= T_CHECK) {
        const mp = MAPPOS[o];
        arc(t, w, h, P, o);
        const fp = project(barTop(faroBar), w, h);
        valueChip(fp, 'Faro, today', `${fmt(FARO.t_max_c)} °C`, AMBER, 1, P, 'left');
        const lp = project([mp[0] + LONDON_AT[0], mp[1] + 0.9, mp[2] + LONDON_AT[1]], w, h);
        const la = sstep(prog(t, T_CHECK + 0.2, T_CHECK + 0.6));
        valueChip(lp, 'London', 'from yesterday', LONDON, la, P, 'below');
      }
      lowerThird(t, w, h, P); persistent(w, h, P); ticker(t - T_COVER, w, h, P);
    };
    const coverHud = () => { apply3D(t, o, true); stage.setCamera(coverShot(S)); stage.camera.updateMatrixWorld(); cover(t, w, h, P, o); persistent(w, h, P); ticker(0, w, h, P); };
    if (cov) coverHud();
    else if (inWipe) {
      hud.save(); hud.beginPath(); hud.rect(split, 0, w, h); hud.clip(); coverHud(); hud.restore();
      hud.save(); hud.beginPath(); hud.rect(0, 0, split, h); hud.clip(); studioHud(); hud.restore();
      hud.fillStyle = AMBER; hud.fillRect(split - bar, 0, bar, h); hud.fillStyle = TEAL; hud.fillRect(split - 6, 0, 6, h);
    } else if (t >= T_ALG && t < T_CHECK) { algarve(t, w, h, P); persistent(w, h, P); ticker(t - T_COVER, w, h, P); }
    else if (t >= T_VERD) { verdict(t, w, h, P); persistent(w, h, P); ticker(t - T_COVER, w, h, P); }
    else studioHud();
    hudTex.needsUpdate = true;
    renderer.autoClear = false; renderer.render(hudScene, hudCam); renderer.autoClear = true;
  }

  function dispose() { for (const d of disposables) d.dispose(); scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.dispose) o.material.dispose(); }); renderer.dispose(); }
  return { render, dispose };
}
