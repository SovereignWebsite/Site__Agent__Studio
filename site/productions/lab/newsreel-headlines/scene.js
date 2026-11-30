// "Also this week": stories 2 to 4 of PrompTugal.news newsreel No. 1, setting A (the desk), 36.5 seconds. v0.1.
// It follows story 1 (the gigafactory), so there is no cover and no ident: it opens on the desk, lower third up.
// [0,2.8] Duarte at the desk, "Portugal's tech investment", 2 of 4. [2.5,2.8] amber wipe.
// [2.8,12.8] cutaway: venture capital in Portugal, two bars (2025, 2026 estimate), "Expected to enter Europe's top ten".
// [12.8,13.1] wipe back. [13.1,15.8] the desk, "Cost holds firms back from AI", 3 of 4.
// [15.8,25.5] cutaway: cost too high, Portugal 60.4 % against the EU 38.4 %. [25.5,25.8] wipe back.
// [25.8,28.5] the desk, "Engineering hubs in Gaia", 4 of 4. [28.5,33.0] cutaway: build, operate, transfer, a hub
// passing from COCUS to the customer. [33.0,33.3] wipe back. [33.3,36.5] Duarte signs off and nods.
// The layer (bug, AI label, clock, ticker) never leaves the screen; every change of picture is one amber wipe.
//
// NARRATION (SAY), seconds from the scene's start. Calm voice, about 2.6 words a second:
//   1. 0.30 to 9.50   "Investment: an Atomico estimate puts Portugal's venture capital at nine hundred and ten million
//                      dollars this year, up from three hundred and twenty million."
//   2. 9.65 to 12.75  "That would put Portugal in Europe's top ten."
//   3. 13.20 to 25.50 "But cost is holding firms back. Of Portuguese companies that considered AI and did not adopt it,
//                      sixty per cent said it cost too much, against thirty-eight per cent across the EU."
//   4. 25.90 to 33.10 "And in Vila Nova de Gaia, COCUS builds engineering hubs and hands them over to firms setting up
//                      in Portugal."
//   5. 33.40 to 35.90 "That was the latest from PrompTugal.news."
//
// Reuses the desk scene's layer (../newsreel-desk/scene.js) and copies its studio set, camera and wipe. Uses the
// PrompTugal.news presenters library 0.1.0 (../newsreel-desk/presenters-0.1.0, Apache-2.0) and Inter (OFL). A lab
// scene component (see ../harness.js). render(t) is a pure function of t. Apache-2.0.

import { LAYER, loadInter, makeLayer } from '../newsreel-desk/scene.js';
import { Stage, Director, loadData } from '../newsreel-desk/presenters-0.1.0/presenters.js';

const A2 = 'https://promptugal.news/articles/portugal-tech-investment-top-10-atomico-estimate.html';
const A3 = 'https://promptugal.news/articles/cost-holds-back-portuguese-firms-from-ai.html';
const A4 = 'https://promptugal.news/articles/cocus-vila-nova-de-gaia-tech-hubs.html';
const SECONDS = 36.5;
export const meta = {
  id: 'newsreel-headlines',
  title: 'PrompTugal.news, the desk: also this week (stories 2 to 4)',
  beat: "Three more stories from the desk: an estimate that Portugal's venture capital nearly triples, cost holding Portuguese firms back from AI more than EU peers, and engineering hubs in Gaia built, run and handed over.",
  seconds: SECONDS,
  sources: [
    { title: "Portugal's tech investment, an Atomico estimate (PrompTugal.news, 26 Nov 2026)", url: A2 },
    { title: 'Cost holds back Portuguese firms from AI (PrompTugal.news, 26 Nov 2026)', url: A3 },
    { title: 'COCUS in Vila Nova de Gaia: engineering hubs (PrompTugal.news, 26 Nov 2026)', url: A4 },
    { title: 'PrompTugal.news presenters library 0.1.0', url: 'https://bulletins.promptugal.news/lib/presenters/' },
  ],
};

const { NAVY, NAVY2, INK, AMBER, TEAL, SOFT, FONT } = LAYER;
const CLOCK = 'LISBON · MON 30 NOV';   // Lisbon only, no time of day (c.newsreel, 30 Nov)
const SERIF = 'Georgia, "DejaVu Serif", "Liberation Serif", serif';
const TICK = [['29 Nov', "Portugal's AI gigafactory plan and where the EU call stands"], ['29 Nov', 'How an AI agent changes jobs without losing its trail']];

const STRAPS = {
  d2: ["Portugal's tech investment", '26 Nov · AICEP, citing Atomico, via PrompTugal.news', '2 of 4'],
  d3: ['Cost holds firms back from AI', '26 Nov · Eurostat, via PrompTugal.news', '3 of 4'],
  d4: ['Engineering hubs in Gaia', '26 Nov · AICEP, via PrompTugal.news', '4 of 4'],
  end: ['PrompTugal.news · the latest', '', ''],
};
const C2 = { head: 'Venture capital in Portugal', y1: '2025:', v1: '320 million dollars', y2: '2026 (estimate):', v2: '910 million dollars',
  line: "Expected to enter Europe's top ten", note: "An estimate, relayed by Portugal's trade agency",
  src: "Atomico's State of European Tech 2026, via AICEP, 24 Nov 2026; PrompTugal.news, 26 Nov" };
const C3 = { head: 'Firms that considered AI but did not adopt it, 2025: cost too high', src: 'Eurostat (isoc_eb_ai), 2025 data; PrompTugal.news, 26 Nov' };
const C4 = { head: 'COCUS in Vila Nova de Gaia: build, operate, transfer', steps: ['Build', 'Operate', 'Transfer to the customer'],
  note: 'From a trade-agency profile, not an audit', src: 'AICEP Portugal Global; PrompTugal.news, 26 Nov' };

// the narration, split where the pictures change (see the comment at the top)
const SAY = [
  [0.3, 9.5, 's2a', "Investment: an Atomico estimate puts Portugal's venture capital at nine hundred and ten million dollars this year, up from three hundred and twenty million."],
  [9.65, 12.75, 's2b', "That would put Portugal in Europe's top ten."],
  [13.2, 25.5, 's3', 'But cost is holding firms back. Of Portuguese companies that considered AI and did not adopt it, sixty per cent said it cost too much, against thirty-eight per cent across the EU.'],
  [25.9, 33.1, 's4', 'And in Vila Nova de Gaia, COCUS builds engineering hubs and hands them over to firms setting up in Portugal.'],
  [33.4, 35.9, 's5', 'That was the latest from PrompTugal.news.'],
];
// the wipes: [range, new picture, old picture]. d* are the desk, c* the full-frame cutaways.
const WIPES = [[[2.5, 2.8], 'c2', 'd2'], [[12.8, 13.1], 'd3', 'c2'], [[15.5, 15.8], 'c3', 'd3'], [[25.5, 25.8], 'd4', 'c3'], [[28.2, 28.5], 'c4', 'd4'], [[33.0, 33.3], 'end', 'c4']];
const DESK = { d2: [0, 2.8, 'a'], d3: [12.8, 15.8, 'a'], d4: [25.5, 28.5, 'a'], end: [33.0, SECONDS, 'e'] };   // start, end, shot
const CUT0 = { c2: 2.5, c3: 15.5, c4: 28.2 };   // each cutaway's own clock starts with its wipe
const HOLD = [[12.8, 12.4], [25.5, 25.2], [33.0, 32.8], [99, 36.0]];   // reduced motion: one settled frame per story

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const outBack = (x) => { x = clamp(x); const c = 1.4; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const prog = (t, a, b) => clamp((t - a) / (b - a));

// Approximate mouth cues from the words (copied from the desk scene). No audio: only so the mouth reads as speech.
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

// camera shots, from the desk scene: a is the desk shot (a slow push), e the closer one
const SHOTS = {
  land: { a0: [[0.22, 1.6, 4.15], [-0.18, 1.4, -1.2], 30], a1: [[0.32, 1.6, 3.85], [-0.08, 1.41, -1.2], 30],
    e0: [[0.62, 1.62, 3.2], [0.42, 1.47, -1.2], 30], e1: [[0.64, 1.62, 3.05], [0.45, 1.48, -1.2], 30] },
  port: { a0: [[0.72, 1.95, 5.0], [0.7, 1.78, -1.0], 50], a1: [[0.73, 1.95, 4.75], [0.71, 1.8, -1.0], 50],
    e0: [[0.75, 1.9, 4.2], [0.74, 1.72, -1.0], 50], e1: [[0.75, 1.9, 4.0], [0.74, 1.73, -1.0], 50] },
};
const WALL = { land: { pos: [-1.3, 1.56, -2.6], rotY: 0.16 }, port: { pos: [0.6, 3.05, -2.6], rotY: 0 } };

export async function create({ canvas, THREE, reduced }) {
  const [data] = await Promise.all([loadData(), loadInter()]);
  const spec = { ...data.characters.presenters.find((p) => p.id === 'anchor'), slot: [0.75, -0.25] };
  const stage = new Stage(canvas, [spec], { set: false, flat: true, background: NAVY });
  const renderer = stage.renderer, scene = stage.scene;
  const disposables = [], keep = (x) => { disposables.push(x); return x; };

  const lights = [];
  scene.traverse((o) => { if (o.isLight) lights.push({ o, base: o.intensity }); });
  for (const l of lights) { if (l.o.isHemisphereLight) { l.o.color.set('#c9d6ea'); l.o.groundColor.set('#1a1a22'); } else if (l.o.position.z > 0 && l.o.position.x < 0) l.o.color.set('#ffe2b0'); else if (l.o.position.z < 0) l.o.color.set(TEAL); }

  // his beats: he looks to the wall just before each cutaway, is concerned for the cost story, nods to sign off
  const tracks = {}; for (const [a, b, id, text] of SAY) tracks[id] = mouthCues(text, b - a);
  const common = [
    { t: 0, who: 'anchor', do: 'look', dir: 'camera' },
    { t: 0.1, who: 'anchor', do: 'expression', name: 'smile', dur: 1.2 },
    ...SAY.map(([a, b, id]) => ({ t: a, who: 'anchor', do: 'speak', track: id, dur: b - a })),
    { t: 0.6, who: 'anchor', do: 'openPalms', dur: 1.6 },
    { t: 13.0, who: 'anchor', do: 'look', dir: 'camera' },
    { t: 13.2, who: 'anchor', do: 'expression', name: 'concerned', dur: 2.4 },
    { t: 25.7, who: 'anchor', do: 'look', dir: 'camera' },
    { t: 25.9, who: 'anchor', do: 'expression', name: 'smile', dur: 1.2 },
    { t: 26.3, who: 'anchor', do: 'openPalms', dur: 1.5 },
    { t: 32.9, who: 'anchor', do: 'look', dir: 'camera' },
    { t: 33.3, who: 'anchor', do: 'expression', name: 'smile', dur: 2.6 },
    { t: 35.5, who: 'anchor', do: 'nod', amount: 0.7 },
  ];
  const turn = (t) => ({ land: [{ t, who: 'anchor', do: 'look', dir: 'content' }, { t: t + 0.1, who: 'anchor', do: 'present', dur: 1.5 }],
    port: [{ t, who: 'anchor', do: 'lookAt', target: WALL.port.pos.slice(), dur: 1.3 }] });
  const own = { land: [], port: [] };
  for (const t of [1.9, 14.9, 27.6]) { const x = turn(t); own.land.push(...x.land); own.port.push(...x.port); }
  const makeDirector = (o) => new Director({ specs: [spec], moves: data.moves, chars: stage.byId, tracks,
    chor: { duration: SECONDS, auto: { idle: true, blink: true, fidget: false }, groups: { all: ['anchor'] }, beats: [], camera: [], cues: [...common, ...own[o]].sort((a, b) => a.t - b.t) } });
  const directors = { land: makeDirector('land'), port: makeDirector('port') };

  // ---------- the set (copied from the desk scene, lights fully up) ----------
  const set = new THREE.Group(); scene.add(set);
  const VS = 'varying vec2 vU; varying vec3 vW; void main(){ vU = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }';
  const uOn = { value: 1 };
  const wallMat = keep(new THREE.ShaderMaterial({ uniforms: { uOn }, vertexShader: VS, fragmentShader: `uniform float uOn; varying vec2 vU; varying vec3 vW;
    float h(float n){ return fract(sin(n * 91.7) * 43758.5); }
    void main(){
      vec3 top = vec3(0.071, 0.149, 0.227), bot = vec3(0.043, 0.078, 0.125);
      vec3 c = mix(bot, top, smoothstep(-0.5, 6.0, vW.y));
      float slot = floor(vW.x / 1.15), fx = fract(vW.x / 1.15);
      float slat = smoothstep(0.46, 0.5, fx) * (1.0 - smoothstep(0.5, 0.54, fx)) * smoothstep(0.0, 1.2, vW.y) * (1.0 - smoothstep(3.0, 5.5, vW.y));
      vec3 sc = mix(vec3(1.0, 0.784, 0.341), vec3(0.373, 0.816, 0.773), step(0.5, h(slot)));
      c += sc * slat * 0.28 * (0.5 + 0.5 * h(slot + 3.0));
      float line = exp(-pow((vW.y - 2.95) * 26.0, 2.0)); c += vec3(0.373, 0.816, 0.773) * line * 0.45;
      float glowx = exp(-pow(vW.x + 1.5, 2.0) / 9.0) * exp(-pow(vW.y - 1.8, 2.0) / 3.0); c += vec3(0.09, 0.16, 0.22) * glowx;
      c *= mix(0.22, 1.0, uOn);
      gl_FragColor = vec4(c, 1.0);
    }` }));
  const backWall = new THREE.Mesh(keep(new THREE.PlaneGeometry(40, 12)), wallMat); backWall.position.set(0, 4, -4.2); set.add(backWall);
  const floorMat = keep(new THREE.ShaderMaterial({ uniforms: { uOn, uWall: { value: new THREE.Vector2(-1.55, -1.5) } }, vertexShader: VS, fragmentShader: `uniform float uOn; uniform vec2 uWall; varying vec3 vW;
    void main(){
      vec3 c = vec3(0.027, 0.047, 0.078);
      float d = length((vW.xz - vec2(0.75, -0.1)) * vec2(0.8, 1.1));
      c += vec3(0.10, 0.085, 0.06) * exp(-d * d / 3.0);
      float ring = exp(-pow((d - 2.6) * 18.0, 2.0)); c += vec3(0.373, 0.816, 0.773) * ring * 0.35;
      float ring2 = exp(-pow((d - 3.1) * 30.0, 2.0)); c += vec3(1.0, 0.784, 0.341) * ring2 * 0.18;
      float refl = exp(-pow(vW.x - uWall.x, 2.0) / 2.2) * smoothstep(3.0, uWall.y, vW.z) * smoothstep(uWall.y - 0.2, uWall.y + 0.6, vW.z);
      c += vec3(0.85, 0.84, 0.80) * refl * 0.06;
      c *= mix(0.25, 1.0, uOn);
      gl_FragColor = vec4(c, 1.0);
    }` }));
  const floor = new THREE.Mesh(keep(new THREE.PlaneGeometry(40, 30)), floorMat); floor.rotation.x = -Math.PI / 2; set.add(floor);
  const pillarGeo = keep(new THREE.BoxGeometry(0.12, 4.2, 0.12));
  for (const [x, z, col] of [[-4.6, -3.6, AMBER], [-3.4, -3.9, TEAL], [3.9, -3.7, TEAL], [5.1, -3.4, AMBER], [-6.0, -2.8, TEAL], [6.4, -2.6, AMBER]]) {
    const m = keep(new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.85 })), p = new THREE.Mesh(pillarGeo, m); p.position.set(x, 2.1, z); set.add(p);
  }
  const deskH = 1.04, R = 3.2, C = [0.75, -3.05], TH = 0.86;
  const deskCv = document.createElement('canvas'); deskCv.width = 1024; deskCv.height = 256;
  { const g = deskCv.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#16304a'); gr.addColorStop(1, '#0a1522'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 256);
    g.fillStyle = AMBER; g.fillRect(0, 18, 1024, 7); g.fillStyle = TEAL; g.globalAlpha = 0.7; g.fillRect(0, 238, 1024, 5); g.globalAlpha = 1;
    for (let i = 0; i < 26; i++) { g.fillStyle = i % 2 ? 'rgba(95,208,197,0.10)' : 'rgba(255,200,87,0.07)'; g.fillRect(i * 40 + 6, 40, 3, 186); }
    const lg = g.createLinearGradient(0, 0, 1024, 0); lg.addColorStop(0, 'rgba(255,200,87,0)'); lg.addColorStop(0.5, 'rgba(255,200,87,0.55)'); lg.addColorStop(1, 'rgba(255,200,87,0)'); g.fillStyle = lg; g.fillRect(0, 120, 1024, 3); }
  const deskTex = keep(new THREE.CanvasTexture(deskCv)); deskTex.colorSpace = THREE.SRGBColorSpace;
  const deskFront = new THREE.Mesh(keep(new THREE.CylinderGeometry(R, R, deskH, 48, 1, true, -TH / 2, TH)), keep(new THREE.MeshBasicMaterial({ map: deskTex })));
  deskFront.position.set(C[0], deskH / 2, C[1]); set.add(deskFront);
  const deskTop = new THREE.Mesh(keep(new THREE.RingGeometry(R - 0.78, R + 0.04, 48, 1, -Math.PI / 2 - TH / 2, TH)), keep(new THREE.MeshStandardMaterial({ color: '#d9dde2', roughness: 0.35, metalness: 0.1, side: THREE.DoubleSide })));
  deskTop.rotation.x = -Math.PI / 2; deskTop.position.set(C[0], deskH + 0.002, C[1]); set.add(deskTop);
  const deskEdge = new THREE.Mesh(keep(new THREE.CylinderGeometry(R + 0.045, R + 0.045, 0.035, 48, 1, true, -TH / 2, TH)), keep(new THREE.MeshBasicMaterial({ color: AMBER })));
  deskEdge.position.set(C[0], deskH - 0.01, C[1]); set.add(deskEdge);

  // the video wall: a story card per desk segment, drawn in code (no screenshot), seen through a 16:9 window that pans
  const PW = 1024, PH = 1800;
  function drawPage(date, title, kind) {
    const page = document.createElement('canvas'); page.width = PW; page.height = PH; const g = page.getContext('2d');
    g.fillStyle = INK; g.fillRect(0, 0, PW, PH);
    g.fillStyle = NAVY; g.fillRect(0, 0, PW, 92); g.font = `700 44px ${FONT}`; g.textBaseline = 'middle';
    g.fillStyle = INK; g.fillText('PrompTugal', 48, 47); const w = g.measureText('PrompTugal').width; g.fillStyle = AMBER; g.fillText('.news', 48 + w, 47);
    g.font = `400 26px ${FONT}`; g.fillStyle = SOFT; g.textAlign = 'right'; g.fillText('The latest', PW - 48, 48); g.textAlign = 'left';
    g.fillStyle = '#b07d10'; g.font = `700 28px ${FONT}`; g.fillText(date, 64, 150);
    g.fillStyle = NAVY; g.font = `700 76px ${SERIF}`; g.textBaseline = 'alphabetic';
    let line = '', y = 260; const lines = [];
    for (const wd of title.split(' ')) { const tryL = line ? line + ' ' + wd : wd; if (g.measureText(tryL).width > PW - 128) { lines.push(line); line = wd; } else line = tryL; } lines.push(line);
    for (const l of lines) { g.fillText(l, 64, y); y += 90; }
    g.fillStyle = '#c9cfd4'; g.fillRect(64, y, PW - 128, 2); y += 34;
    const hy = y, hh = 470, hx = 64, hw = PW - 128; g.fillStyle = NAVY2; g.fillRect(hx, hy, hw, hh);
    if (kind === 'bars') { g.fillStyle = TEAL; g.fillRect(hx + 260, hy + hh - 60 - 120, 150, 120); g.fillStyle = AMBER; g.fillRect(hx + 500, hy + hh - 60 - 340, 150, 340); g.fillStyle = 'rgba(244,241,232,0.3)'; g.fillRect(hx + 180, hy + hh - 60, hw - 360, 4); }
    else if (kind === 'hbars') { for (const [r, f, c] of [[0, 0.604, AMBER], [1, 0.384, TEAL]]) { g.fillStyle = 'rgba(244,241,232,0.1)'; g.fillRect(hx + 80, hy + 130 + r * 150, hw - 160, 90); g.fillStyle = c; g.fillRect(hx + 80, hy + 130 + r * 150, (hw - 160) * f, 90); } }
    else if (kind === 'hub') { for (let i = 0; i < 3; i++) { g.strokeStyle = i === 2 ? TEAL : AMBER; g.lineWidth = 6; g.strokeRect(hx + 60 + i * 300, hy + 150, 220, 170); if (i < 2) { g.fillStyle = INK; g.fillRect(hx + 290 + i * 300, hy + 232, 60, 6); } } }
    else { for (let r = 0; r < 4; r++) { g.fillStyle = r % 2 ? 'rgba(95,208,197,0.5)' : 'rgba(255,200,87,0.5)'; g.fillRect(hx + 80, hy + 80 + r * 90, (hw - 160) * (0.9 - r * 0.12), 40); } }
    y = hy + hh + 50;
    g.fillStyle = '#9aa6b1'; for (let i = 0; y < PH - 60; i++) { const wl = i % 6 === 5 ? 0.55 : 0.92 - (i % 3) * 0.05; g.fillRect(64, y, (PW - 128) * wl, 16); y += i % 6 === 5 ? 64 : 34; }
    const tex = keep(new THREE.CanvasTexture(page)); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; return tex;
  }
  const SW = 3.0, SH = SW * 9 / 16, VIS = (PW * 9 / 16) / PH;
  const pages = { d2: drawPage('26 NOV 2026', STRAPS.d2[0], 'bars'), d3: drawPage('26 NOV 2026', STRAPS.d3[0], 'hbars'), d4: drawPage('26 NOV 2026', STRAPS.d4[0], 'hub'), end: drawPage('30 NOV 2026', 'The latest', 'list') };
  for (const p of Object.values(pages)) p.repeat.set(1, VIS);
  const vwall = new THREE.Group(); set.add(vwall);
  const bezel = new THREE.Mesh(keep(new THREE.BoxGeometry(SW + 0.12, SH + 0.12, 0.08)), keep(new THREE.MeshStandardMaterial({ color: '#0a0f16', roughness: 0.4, metalness: 0.5 }))); bezel.position.z = -0.05; vwall.add(bezel);
  const screenMat = keep(new THREE.MeshBasicMaterial({ map: pages.d2, color: 0xffffff }));
  const screen = new THREE.Mesh(keep(new THREE.PlaneGeometry(SW, SH)), screenMat); vwall.add(screen);
  const halo = new THREE.Mesh(keep(new THREE.PlaneGeometry(SW * 1.7, SH * 1.9)), keep(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uOn },
    vertexShader: VS, fragmentShader: 'uniform float uOn; varying vec2 vU; void main(){ vec2 p = (vU - 0.5) * vec2(1.7, 1.9); vec2 q = max(abs(p) - vec2(0.5), 0.0); float d = length(q); gl_FragColor = vec4(vec3(0.30, 0.42, 0.50) * exp(-d * d * 30.0) * 0.55 * uOn, 1.0); }' })));
  halo.position.z = -0.1; vwall.add(halo);

  // ---------- the HUD ----------
  const hudCv = document.createElement('canvas'), hud = hudCv.getContext('2d'), L = makeLayer(hud), { txt, tw, wrap, rrect } = L;
  const hudTex = keep(new THREE.CanvasTexture(hudCv)); hudTex.colorSpace = THREE.SRGBColorSpace; hudTex.minFilter = THREE.LinearFilter; hudTex.generateMipmaps = false;
  const hudScene = new THREE.Scene(), hudCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  hudScene.add(new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.MeshBasicMaterial({ map: hudTex, transparent: true, depthTest: false, depthWrite: false }))));

  // the persistent layer, as the shared one but with this scene's clock (Lisbon only)
  function persistent(W, H, P) {
    const portrait = H > W, sh = P.bugY + P.aiS + 30, gw = portrait ? W : W * 0.62;
    const gr = hud.createLinearGradient(0, 0, gw, 0); gr.addColorStop(0, 'rgba(5,10,17,0.72)'); gr.addColorStop(0.75, 'rgba(5,10,17,0.4)'); gr.addColorStop(1, 'rgba(5,10,17,0)');
    hud.fillStyle = gr; hud.fillRect(0, 0, gw, sh);
    L.mark(P.m, P.bugY, P.bugS);
    L.label(P.m, P.bugY + P.aiS + 12, P.aiS, W - 2 * P.m);
    const cw = tw(CLOCK, P.clockS, 700, 1), cx = W - P.m, cy = P.clockY, pad = portrait ? 10 : 16;
    hud.fillStyle = 'rgba(5,10,17,0.72)'; hud.fillRect(cx - cw - pad, cy - P.clockS - 6, cw + pad * 2, P.clockS + 16);
    hud.fillStyle = AMBER; hud.fillRect(cx - cw - pad, cy - P.clockS - 6, 4, P.clockS + 16);
    txt(CLOCK, cx + pad - 12, cy + 1, P.clockS, 700, INK, 'right', 1);
  }
  // the lower-third, as the shared one, but the second tier wraps when it is too wide, and may be left out
  function lowerThird(k, W, H, P, title, sub, ctr) {
    if (k <= 0) return;
    const x = P.m, yb = P.ltBottom, h1 = P.ltS * 1.55, avail = W - 2 * P.m;
    const tW = tw(title, P.ltS, 700), cW = ctr ? tw(ctr, P.lt2S, 700) : 0;
    const w = Math.min(avail, tW + (ctr ? cW + 76 : 40));
    const sl = sub ? wrap(sub, P.lt2S, 400, avail - 40) : [], h2 = sl.length ? P.lt2S * 1.7 + (sl.length - 1) * P.lt2S * 1.25 : 0;
    const w2 = sl.length ? Math.max(Math.max(...sl.map((s) => tw(s, P.lt2S, 400))) + 40, w * 0.7) : 0;
    hud.save(); hud.beginPath(); hud.rect(x, yb - h1 - h2 - 4, Math.max(w, w2) * k, h1 + h2 + 8); hud.clip();
    hud.fillStyle = AMBER; hud.fillRect(x, yb - h1 - h2, w, h1); txt(title, x + 20, yb - h2 - h1 / 2 + P.ltS * 0.36, P.ltS, 700, NAVY);
    if (sl.length) { hud.fillStyle = 'rgba(11,20,32,0.95)'; hud.fillRect(x, yb - h2, w2, h2); sl.forEach((s, i) => txt(s, x + 20, yb - h2 + P.lt2S * 1.21 + i * P.lt2S * 1.25, P.lt2S, 400, INK)); }
    if (ctr) { hud.fillStyle = 'rgba(11,20,32,0.25)'; hud.fillRect(x + w - cW - 38, yb - h2 - h1 + 9, 1.5, h1 - 18); txt(ctr, x + w - 18, yb - h2 - h1 / 2 + P.lt2S * 0.36, P.lt2S, 700, NAVY, 'right'); }
    hud.restore();
  }

  const plate = (W, H) => { hud.fillStyle = NAVY; hud.fillRect(0, 0, W, H); const g = hud.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(18,38,58,0.9)'); g.addColorStop(1, 'rgba(18,38,58,0)'); hud.fillStyle = g; hud.fillRect(0, 0, W, H); };
  function head(s, C, a) { hud.globalAlpha = a; let y = C.headY; for (const l of wrap(s, C.headS, 800, C.w)) { txt(l, C.x, y, C.headS, 800, INK); y += C.headS * 1.15; } hud.globalAlpha = 1; return y - C.headS * 1.15; }
  function sources(C, a, s) {
    hud.save(); hud.globalAlpha = a; const ls = wrap(s, C.srcS, 400, C.w); let y = C.srcY - (ls.length - 1) * C.srcS * 1.3;
    hud.fillStyle = 'rgba(244,241,232,0.18)'; hud.fillRect(C.x, y - C.srcS - 14, C.w, 1.5);
    for (const l of ls) { txt(l, C.x, y, C.srcS, 400, SOFT); y += C.srcS * 1.3; }
    hud.restore();
  }
  function note(s, x, y, C, w) { hud.strokeStyle = SOFT; hud.lineWidth = 2.5; let yy = y; wrap(s, C.noteS, 400, w - 26).forEach((l, i) => { if (!i) { hud.beginPath(); hud.arc(x + 7, yy - C.noteS * 0.35, 6, 0, Math.PI * 2); hud.stroke(); } txt(l, x + 24, yy, C.noteS, 400, SOFT); yy += C.noteS * 1.3; }); }

  // cutaway 2: two bars grow from zero (on the words), the values land at their tops; the line and the caveat
  function cut2(t, W, H, C) {
    plate(W, H); const u = t - CUT0.c2, B = C.c2;
    head(C2.head, C, sstep(u / 0.3));
    hud.fillStyle = 'rgba(244,241,232,0.3)'; hud.globalAlpha = sstep(prog(u, 0.2, 0.6)); hud.fillRect(B.x0, B.base, B.x1 - B.x0, 3); hud.globalAlpha = 1;
    for (const [bx, val, yr, v, c, a] of [[B.b1, 320, C2.y1, C2.v1, TEAL, 7.4], [B.b2, 910, C2.y2, C2.v2, AMBER, 3.6]]) {
      const g = ease(prog(t, a, a + 1.0)); if (g <= 0) continue;
      const hh = B.maxH * val / 910 * g, top = B.base - hh;
      hud.fillStyle = c; hud.fillRect(bx, top, B.bw, hh);
      const la = sstep(prog(t, a + 0.7, a + 1.1)); hud.globalAlpha = la;
      txt(yr, bx, top - B.valS - 22, B.yrS, 600, SOFT); txt(v, bx, top - 14, B.valS, 800, c === AMBER ? AMBER : INK); hud.globalAlpha = 1;
    }
    const la = sstep(prog(t, 9.7, 10.1)); hud.globalAlpha = la; let y = B.lineY; const y0 = y;
    for (const l of wrap(C2.line, B.lineS, 800, B.lineW - 26)) { y += B.lineS * 1.15; txt(l, B.lineX + 26, y, B.lineS, 800, INK); }
    hud.fillStyle = AMBER; hud.fillRect(B.lineX, y0 + B.lineS * 0.25, 6, y - y0); hud.globalAlpha = sstep(prog(t, 10.5, 10.9));
    note(C2.note, B.lineX, y + B.gap, C, B.lineW); hud.globalAlpha = 1;
    sources(C, sstep(u / 0.4), C2.src);
  }
  // cutaway 3: two shares of the whole, Portugal (amber) against the EU (teal)
  function cut3(t, W, H, C) {
    plate(W, H); const u = t - CUT0.c3, B = C.c3;
    const hy = head(C3.head, C, sstep(u / 0.3));
    [['Portugal', 60.4, AMBER, 19.3], ['EU', 38.4, TEAL, 22.7]].forEach(([name, v, c, a], i) => {
      const y = hy + B.top + i * B.row, ra = sstep(prog(u, 0.5 + i * 0.2, 0.9 + i * 0.2)); hud.globalAlpha = ra;
      const ly = B.labelAbove ? y : y + B.barH / 2 + B.nameS * 0.36, bx = B.labelAbove ? C.x : C.x + B.nameW, by = B.labelAbove ? y + B.nameS * 0.5 : y;
      txt(name, C.x, ly, B.nameS, 700, INK);
      const tw2 = C.w - (bx - C.x); hud.fillStyle = 'rgba(244,241,232,0.08)'; hud.fillRect(bx, by, tw2, B.barH);
      const g = ease(prog(t, a, a + 1.0)), bw = tw2 * v / 100 * g; hud.globalAlpha = 1;
      if (g > 0) { hud.fillStyle = c; hud.fillRect(bx, by, bw, B.barH); hud.globalAlpha = sstep(prog(t, a + 0.6, a + 1.0)); txt(`${v} %`, bx + bw + 16, by + B.barH / 2 + B.valS * 0.36, B.valS, 800, c); hud.globalAlpha = 1; }
    });
    sources(C, sstep(u / 0.4), C3.src);
  }
  // a hub: a rounded block with a node and three spokes. col its colour, s its size.
  function hubIcon(cx, cy, s, col) {
    hud.save(); hud.strokeStyle = col; hud.fillStyle = col; hud.lineWidth = Math.max(2.5, s * 0.06);
    rrect(cx - s / 2, cy - s / 2, s, s, s * 0.18); hud.fillStyle = 'rgba(11,20,32,0.9)'; hud.fill(); hud.stroke(); hud.fillStyle = col;
    const pts = [[-0.25, -0.22], [0.25, -0.22], [0, 0.27]];
    hud.beginPath(); for (const [px, py] of pts) { hud.moveTo(cx, cy); hud.lineTo(cx + px * s, cy + py * s); } hud.stroke();
    hud.beginPath(); hud.arc(cx, cy, s * 0.11, 0, Math.PI * 2); hud.fill();
    for (const [px, py] of pts) { hud.beginPath(); hud.arc(cx + px * s, cy + py * s, s * 0.08, 0, Math.PI * 2); hud.fill(); }
    hud.restore();
  }
  // cutaway 4: build, operate, transfer, as three steps; the hub travels from COCUS to the customer
  function cut4(t, W, H, C) {
    plate(W, H); const u = t - CUT0.c4, B = C.c4;
    const hy = head(C4.head, C, sstep(u / 0.3));
    const bw = (C.w - 2 * B.gap) / 3, by = hy + B.top, bx = (i) => C.x + i * (bw + B.gap);
    // who holds it: COCUS for the first two steps, the customer for the last
    const pa = sstep(prog(u, 0.3, 0.7)); hud.globalAlpha = pa;
    hud.fillStyle = AMBER; hud.fillRect(bx(0), by - B.partyGap, bx(1) + bw - bx(0), 3); txt('COCUS', bx(0), by - B.partyGap - 12, B.partyS, 800, AMBER);
    hud.fillStyle = TEAL; hud.fillRect(bx(2), by - B.partyGap, bw, 3); txt('Customer', bx(2), by - B.partyGap - 12, B.partyS, 800, TEAL); hud.globalAlpha = 1;
    const on = [28.6, 29.5, 30.4];
    for (let i = 0; i < 3; i++) {
      const k = outBack(prog(t, on[i], on[i] + 0.35)); if (k <= 0) continue;
      const cx = bx(i) + bw / 2, cy = by + B.boxH / 2, ww = bw * (0.9 + 0.1 * k), hh = B.boxH * (0.9 + 0.1 * k), col = i === 2 ? TEAL : AMBER;
      hud.save(); hud.globalAlpha = clamp(k * 1.5);
      hud.fillStyle = i === 2 ? 'rgba(95,208,197,0.08)' : 'rgba(255,200,87,0.08)'; rrect(cx - ww / 2, cy - hh / 2, ww, hh, 12); hud.fill();
      hud.strokeStyle = col; hud.lineWidth = 3; rrect(cx - ww / 2, cy - hh / 2, ww, hh, 12); hud.stroke();
      const ls = wrap(C4.steps[i], B.stepS, 700, bw - 16); let y = by + B.boxH - 22 - (ls.length - 1) * B.stepS * 1.15;
      for (const l of ls) { txt(l, cx, y, B.stepS, 700, INK, 'center'); y += B.stepS * 1.15; }
      if (i < 2) {   // the arrow to the next step
        const ax = bx(i) + bw + 10, ax2 = bx(i + 1) - 10, ay = by + B.iconY; hud.fillStyle = SOFT; hud.fillRect(ax, ay - 2, ax2 - ax - 10, 4);
        hud.beginPath(); hud.moveTo(ax2, ay); hud.lineTo(ax2 - 14, ay - 9); hud.lineTo(ax2 - 14, ay + 9); hud.closePath(); hud.fill();
      }
      hud.restore();
    }
    // the hub: built in step 1, run in step 2, handed to the customer in step 3
    const ha = sstep(prog(t, 28.8, 29.1)); if (ha > 0) {
      const m1 = ease(prog(t, 29.5, 30.0)), m2 = ease(prog(t, 30.4, 31.2)), pos = m1 + m2;
      const cx = lerp(bx(0), bx(2), pos / 2) + bw / 2, cy = by + B.iconY - Math.sin(Math.PI * (pos % 1)) * B.iconS * 0.35;
      hud.globalAlpha = ha; hubIcon(cx, cy, B.iconS * (0.6 + 0.4 * outBack(prog(t, 28.8, 29.2))), m2 > 0.5 ? TEAL : AMBER); hud.globalAlpha = 1;
    }
    hud.globalAlpha = sstep(prog(t, 31.5, 31.9)); note(C4.note, C.x, by + B.boxH + B.noteGap, C, C.w); hud.globalAlpha = 1;
    sources(C, sstep(u / 0.4), C4.src);
  }

  const LAYOUT = {
    land: { ...LAYER.land,
      cut: { x: 64, w: 1152, headY: 184, headS: 36, noteS: 24, srcS: 24, srcY: 600,
        c2: { x0: 64, x1: 730, base: 532, maxH: 240, b1: 100, b2: 470, bw: 190, yrS: 24, valS: 32, lineX: 810, lineW: 406, lineY: 300, lineS: 40, gap: 54 },
        c3: { top: 120, row: 140, barH: 72, nameS: 32, nameW: 200, valS: 36, labelAbove: false },
        c4: { gap: 84, top: 84, boxH: 180, stepS: 30, iconY: 52, iconS: 58, partyS: 26, partyGap: 18, noteGap: 46 } } },
    port: { ...LAYER.port,
      cut: { x: 32, w: 656, headY: 250, headS: 40, noteS: 24, srcS: 22, srcY: 1160,
        c2: { x0: 32, x1: 688, base: 800, maxH: 380, b1: 56, b2: 380, bw: 200, yrS: 24, valS: 32, lineX: 32, lineW: 470, lineY: 850, lineS: 40, gap: 60 },
        c3: { top: 240, row: 260, barH: 110, nameS: 36, nameW: 0, valS: 40, labelAbove: true },
        c4: { gap: 46, top: 230, boxH: 320, stepS: 26, iconY: 110, iconS: 96, partyS: 28, partyGap: 20, noteGap: 80 } } },
  };

  const shot = (S, A, B, k) => ({ pos: L3(S[A + '0'][0], S[A + '1'][0], k), look: L3(S[A + '0'][1], S[A + '1'][1], k), fov: lerp(S[A + '0'][2], S[A + '1'][2], k) });
  const deskShot = (t, S, d) => { const [a, b, s] = DESK[d]; return shot(S, s, s, ease(prog(t, a, b))); };

  function render(t0, w, h) {
    let t = clamp(t0, 0, SECONDS);
    if (reduced) t = HOLD.find(([e]) => t < e)[1];
    const portrait = h > w, o = portrait ? 'port' : 'land', P = LAYOUT[o], S = SHOTS[o], WL = WALL[o], director = directors[o];
    stage.setSize(w, h);
    if (hudCv.width !== w || hudCv.height !== h) { hudCv.width = w; hudCv.height = h; }

    // which picture is up, and the wipe between two, if any
    const wipe = WIPES.find(([r]) => t > r[0] && t < r[1]);
    let pic = 'd2'; for (const [r, nw] of WIPES) if (t >= r[1]) pic = nw;
    const deskPic = wipe ? (wipe[1].startsWith('c') ? wipe[2] : wipe[1]) : pic.startsWith('c') ? null : pic;
    if (deskPic) {
      const [a, b] = DESK[deskPic], tex = pages[deskPic]; screenMat.map = tex;
      tex.offset.set(0, 1 - VIS - (deskPic === 'end' ? 0 : lerp(0, 260, ease(prog(t, a, b)))) / PH);
      vwall.position.set(...WL.pos); vwall.rotation.set(0, WL.rotY, 0); floorMat.uniforms.uWall.value.set(WL.pos[0], WL.pos[2]);
      const f = director.frame(t); stage.setCamera(deskShot(t, S, deskPic)); stage.render(f.poses, f.springs, t);
    } else { renderer.setClearColor(NAVY, 1); renderer.clear(); }

    hud.setTransform(1, 0, 0, 1, 0, 0); hud.clearRect(0, 0, w, h); hud.textBaseline = 'alphabetic'; hud.globalAlpha = 1;
    const draw = (p) => {
      if (p === 'c2') return cut2(t, w, h, P.cut); if (p === 'c3') return cut3(t, w, h, P.cut); if (p === 'c4') return cut4(t, w, h, P.cut);
      const a = DESK[p][0] + 0.3, k = p === 'd2' ? 1 : ease(prog(t, a + 0.1, a + 0.4)); lowerThird(k, w, h, P, ...STRAPS[p]);
    };
    if (wipe) {
      const k = prog(t, wipe[0][0], wipe[0][1]), sx = L.wipeSplit(k, w);
      hud.save(); hud.beginPath(); hud.rect(sx, 0, w, h); hud.clip(); draw(wipe[2]); hud.restore();
      hud.save(); hud.beginPath(); hud.rect(0, 0, sx, h); hud.clip(); draw(wipe[1]); hud.restore();
      L.wipeBar(k, w, h);
    } else draw(pic);
    persistent(w, h, P);
    L.ticker(t, w, h, TICK, P);
    hudTex.needsUpdate = true;
    renderer.autoClear = false; renderer.render(hudScene, hudCam); renderer.autoClear = true;
  }

  function dispose() { for (const d of disposables) d.dispose(); scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.dispose) o.material.dispose(); }); renderer.dispose(); }
  return { render, dispose };
}
