// The desk, mock-up 1 of the PrompTugal.news newsreel (setting A): a cover, the ident and story 1, 20 seconds. v0.2.
// [0,0.5] the cover, held still: "Europe to back up to 7 AI gigafactories" over seven slots, one aimed at by an amber
// "Iberian bid" chip; the bug and the AI label. [0.5,0.8] one amber bar wipes it into the ident.
// [0.8,2.6] the ident: the mark lands, "The latest · Sunday 29 November 2026", the studio lights come up while the
// synthetic presenter straightens his tie, the wall switches on, the mark settles into its corner. [2.6,2.9] the wipe.
// [2.9,7.5] the desk: Duarte (the library's 'anchor') opens story 1 with an open-palmed gesture; the wall behind him
// shows the article, drawn in code; the lower-third slides in. [7.5,14.8] the stakes: a cut, he turns to the wall and
// the stakes come out of it: up to seven EU AI gigafactories, the Iberian bid aiming at one of them, Portugal's money,
// and the two caveats. [14.8,20] the timeline: call closed 12 November, today 29 November, selection early 2027, the
// dashed line still waiting, the ring pulsing once at the end. The sources sit under the panel.
// Uses the PrompTugal.news presenters library 0.1.0 (./presenters-0.1.0, Apache-2.0) driving its Stage and Director on
// the lab's canvas. A lab scene component (see ../harness.js). render(t) is a pure function of t. Apache-2.0.

import { Stage, Director, loadData, LABEL } from './presenters-0.1.0/presenters.js';

const ART = 'https://promptugal.news/articles/portugal-ai-gigafactory-plan-eu-call.html';
export const meta = {
  id: 'newsreel-desk',
  title: 'PrompTugal.news, the desk: the cover, the open and story 1',
  beat: 'The EU will back up to seven AI gigafactories and an Iberian bid is aiming at one; at the desk a synthetic presenter reads the story, the stakes come out of the wall behind him, and the timeline waits: call closed on 12 November, selection early 2027.',
  seconds: 20,
  sources: [
    { title: "Portugal's AI gigafactory plan and where the EU call stands (PrompTugal.news, 29 Nov 2026)", url: ART },
    { title: 'Portuguese Government, 25 Jun 2026 (linked from the article)', url: ART },
    { title: 'EuroHPC, 30 Jul 2026 (linked from the article)', url: ART },
    { title: 'PrompTugal.news feed (the ticker headlines)', url: 'https://promptugal.news/feed.xml' },
    { title: 'PrompTugal.news presenters library 0.1.0', url: 'https://bulletins.promptugal.news/lib/presenters/' },
  ],
};

const NAVY = '#0b1420', NAVY2 = '#12263a', INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5', SOFT = '#b8c6d4';
const FONT = 'Inter, "Roboto Condensed", "Arial Narrow", system-ui, sans-serif';
const SERIF = 'Georgia, "DejaVu Serif", "Liberation Serif", serif';

const H1 = "Portugal's AI gigafactory plan and where the EU call stands";
const H2 = "Portugal's tech investment is set to enter Europe's top ten";
const H3 = 'Cost holds back Portuguese firms from AI more than EU peers';
const TICK_OPEN = [['29 Nov', H1], ['26 Nov', H2], ['26 Nov', H3]];
const TICK_DESK = [['26 Nov', H2], ['26 Nov', H3]];   // never repeat what the lower-third is saying
const AI_LABEL = 'synthetic presenter · voice made by AI';
const LIB_LABEL = '1 ' + LABEL + ' · made by code, no real person';   // the library's own corner label, kept
const CLOCK = 'LISBON 13:00 · LONDON 13:00';
const COVER = 'Europe to back up to 7 AI gigafactories';
const STAKES = {
  head: 'Up to 7 AI gigafactories for the EU', bid: 'Iberian bid: Portugal and Spain',
  money: 'Portugal: up to €200 million (first stage), matched by EuroHPC',
  c1: "The government's figures, not checked", c2: 'Not confirmed: whether the bid was submitted',
};
const SOURCES = 'Sources: Portuguese Government, 25 Jun 2026; EuroHPC, 30 Jul 2026; via PrompTugal.news';

// timings, seconds
const T_COVER = 0.5, W_COVER = [0.5, 0.8], T_MARK = [0.8, 1.35], T_LINE = 1.15, T_LIGHTS = [0.9, 2.2], T_SCREEN = 1.9;
const T_SETTLE = [2.15, 2.55], T_WIPE = [2.6, 2.9], T_DESK = 2.75, T_LOWER = 3.6, T_CUT = 7.5, T_STAKES = 7.6, T_TL = 14.8, SECONDS = 20;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const outBack = (x) => { x = clamp(x); const c = 1.4; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const prog = (t, a, b) => clamp((t - a) / (b - a));
function mulberry32(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// Approximate mouth cues (Rhubarb's shapes A to H and X) from the script's words: one onset and one vowel per
// syllable, stretched to fit the time the line has. No audio: this is only so the mouth reads as speech.
function mouthCues(text, seconds) {
  const out = []; let t = 0; const push = (v, d) => { out.push({ start: t, end: t + d, value: v }); t += d; };
  const vowel = (ch) => ({ a: 'D', e: 'C', i: 'B', o: 'E', u: 'F', y: 'C' }[ch] || 'C');
  const onset = (ch) => ('mbp'.includes(ch) ? 'A' : 'fv'.includes(ch) ? 'G' : ch === 'l' ? 'H' : ch === 'w' ? 'F' : 'B');
  for (const tok of text.toLowerCase().split(/(\s+|[,.])/)) {
    if (!tok) continue;
    if (tok === ',') { push('X', 0.22); continue; } if (tok === '.') { push('X', 0.38); continue; } if (/^\s+$/.test(tok)) { push('B', 0.03); continue; }
    const syl = tok.match(/[^aeiouy]*[aeiouy]+/g) || [tok];
    for (const s of syl) { const c = s.match(/^[^aeiouy]+/); if (c) push(onset(c[0][c[0].length - 1]), 0.06); push(vowel(s.replace(/^[^aeiouy]+/, '')[0]), 0.12); }
  }
  const k = seconds / t; for (const c of out) { c.start *= k; c.end *= k; }
  out.push({ start: seconds, end: seconds + 5, value: 'X' }); return { mouthCues: out };
}
// script.md, story 1, split where the pictures change
const SAY = [
  [3.15, 6.5, 's1a', "Portugal's bid for an EU AI gigafactory."],
  [6.6, 8.45, 's1x', 'Europe will support up to seven.'],
  [8.6, 12.3, 's1b', 'In June, the government said Portugal would join an Iberian bid.'],
  [12.4, 14.85, 's1y', "Portugal's share may reach two hundred million."],
  [14.95, 19.25, 's2', 'The EuroHPC call closed on the twelfth of November, and a decision is expected in early twenty twenty-seven.'],
];

// camera shots: [pos, look, fov]
const SHOTS = {
  land: { cold0: [[0.3, 3.0, 12.0], [-0.3, 1.45, -1.5], 36], cold1: [[0.15, 2.65, 10.6], [-0.3, 1.4, -1.5], 36],
    a0: [[0.22, 1.6, 4.15], [-0.18, 1.4, -1.2], 30], a1: [[0.3, 1.6, 3.9], [-0.1, 1.41, -1.2], 30],
    b0: [[-0.35, 1.56, 3.75], [-0.6, 1.46, -1.2], 30], b1: [[-0.25, 1.56, 3.45], [-0.5, 1.47, -1.2], 30] },
  port: { cold0: [[0.4, 3.2, 15.5], [0.3, 2.0, -1.5], 54], cold1: [[0.4, 2.9, 13.8], [0.3, 1.95, -1.5], 54],
    a0: [[0.72, 1.95, 5.0], [0.7, 2.15, -1.0], 50], a1: [[0.73, 1.95, 4.75], [0.71, 2.18, -1.0], 50],
    b0: [[0.95, 1.55, 5.6], [0.72, 2.45, -1.0], 50], b1: [[0.93, 1.58, 5.2], [0.72, 2.5, -1.0], 50] },
};
const WALL = { land: { pos: [-1.3, 1.56, -2.6], rotY: 0.16 }, port: { pos: [0.6, 3.15, -2.6], rotY: 0 } };

export async function create({ canvas, THREE, reduced }) {
  const data = await loadData();
  try { await Promise.all(['800 80px Inter', '700 32px Inter', '600 32px Inter', '500 24px Inter'].map((f) => document.fonts.load(f))); } catch (e) { /* system fallback */ }
  const spec = { ...data.characters.presenters.find((p) => p.id === 'anchor'), slot: [0.75, -0.25] };
  const stage = new Stage(canvas, [spec], { set: false, flat: true, background: NAVY });
  const renderer = stage.renderer, scene = stage.scene;
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  const rand = mulberry32(20261129);

  // the studio light: amber key, teal rim, a little less ambient (the library's lights, retinted)
  const lights = [];
  scene.traverse((o) => { if (o.isLight) lights.push({ o, base: o.intensity }); });
  for (const l of lights) { if (l.o.isHemisphereLight) { l.o.color.set('#c9d6ea'); l.o.groundColor.set('#1a1a22'); } else if (l.o.position.z > 0 && l.o.position.x < 0) l.o.color.set('#ffe2b0'); else if (l.o.position.z < 0) l.o.color.set(TEAL); }

  // speech and the presenter's own beats. Two directors: in portrait the wall is above him, so he points up at it.
  const tracks = {}; for (const [a, b, id, text] of SAY) tracks[id] = mouthCues(text, b - a);
  const wallC = (o) => { const w = WALL[o].pos; return [w[0], w[1], w[2]]; };
  const common = [
    { t: 0.9, who: 'anchor', do: 'straightenTie', dur: 1.8 },  // readying himself while the lights come up
    { t: 2.7, who: 'anchor', do: 'look', dir: 'camera' },
    { t: 2.9, who: 'anchor', do: 'expression', name: 'smile', dur: 1.0 },
    ...SAY.map(([a, b, id]) => ({ t: a, who: 'anchor', do: 'speak', track: id, dur: b - a })),
    { t: 4.5, who: 'anchor', do: 'openPalms', dur: 2.0 },     // "an EU AI gigafactory": here it is
    { t: 6.7, who: 'anchor', do: 'nod', amount: 0.5 },
    { t: 9.9, who: 'anchor', do: 'look', dir: 'camera' },
    { t: 11.2, who: 'anchor', do: 'nod', amount: 0.5 },
    { t: 15.0, who: 'anchor', do: 'nod', amount: 0.35 },
    { t: 17.2, who: 'anchor', do: 'expression', name: 'concerned', dur: 1.8 },
    { t: 19.3, who: 'anchor', do: 'nod', amount: 0.7 },
  ];
  const own = {
    land: [{ t: 7.3, who: 'anchor', do: 'look', dir: 'content' }, { t: 7.45, who: 'anchor', do: 'present', dur: 2.3 },
      { t: 12.5, who: 'anchor', do: 'look', dir: 'content' }, { t: 13.9, who: 'anchor', do: 'look', dir: 'camera' }],
    port: [{ t: 7.4, who: 'anchor', do: 'lookAt', target: wallC('port'), dur: 2.4 },
      { t: 12.5, who: 'anchor', do: 'lookAt', target: wallC('port'), dur: 1.5 }],
  };
  const makeDirector = (o) => new Director({ specs: [spec], moves: data.moves, chars: stage.byId, tracks,
    chor: { duration: SECONDS, auto: { idle: true, blink: true, fidget: false }, groups: { all: ['anchor'] }, beats: [], camera: [], cues: [...common, ...own[o]].sort((a, b) => a.t - b.t) } });
  const directors = { land: makeDirector('land'), port: makeDirector('port') };

  // ---------- the set ----------
  const set = new THREE.Group(); scene.add(set);
  const VS = 'varying vec2 vU; varying vec3 vW; void main(){ vU = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }';
  const uOn = { value: 1 };
  // back wall: deep navy, vertical light slats, one teal line at shoulder height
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
  // floor: dark, a soft pool of light under the desk, one teal ring around it, and the wall's reflection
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
  // light pillars at the edges of the set
  const pillarGeo = keep(new THREE.BoxGeometry(0.12, 4.2, 0.12)), pillars = [];
  for (const [x, z, col] of [[-4.6, -3.6, AMBER], [-3.4, -3.9, TEAL], [3.9, -3.7, TEAL], [5.1, -3.4, AMBER], [-6.0, -2.8, TEAL], [6.4, -2.6, AMBER]]) {
    const m = keep(new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.85 })), p = new THREE.Mesh(pillarGeo, m); p.position.set(x, 2.1, z); set.add(p); pillars.push(m);
  }

  // the desk: a shallow arc that bulges towards the camera, an LED front with the mark, a pale top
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

  // the video wall: the article as a page drawn in code (no screenshot), seen through a 16:9 window that pans
  const PW = 1024, PH = 1800, page = document.createElement('canvas'); page.width = PW; page.height = PH;
  { const g = page.getContext('2d'); g.fillStyle = INK; g.fillRect(0, 0, PW, PH);
    g.fillStyle = NAVY; g.fillRect(0, 0, PW, 92); g.font = `700 44px ${FONT}`; g.textBaseline = 'middle';
    g.fillStyle = INK; g.fillText('PrompTugal', 48, 47); const w = g.measureText('PrompTugal').width; g.fillStyle = AMBER; g.fillText('.news', 48 + w, 47);
    g.font = `500 26px ${FONT}`; g.fillStyle = '#b8c6d4'; g.textAlign = 'right'; g.fillText('The latest', PW - 48, 48); g.textAlign = 'left';
    g.fillStyle = '#b07d10'; g.font = `700 28px ${FONT}`; g.fillText('29 NOV 2026', 64, 150);
    g.fillStyle = NAVY; g.font = `700 70px ${SERIF}`; g.textBaseline = 'alphabetic';
    const words = H1.split(' '); let line = '', y = 250; const lines = [];
    for (const wd of words) { const tryL = line ? line + ' ' + wd : wd; if (g.measureText(tryL).width > PW - 128) { lines.push(line); line = wd; } else line = tryL; } lines.push(line);
    for (const l of lines) { g.fillText(l, 64, y); y += 84; }
    g.font = `500 30px ${FONT}`; g.fillStyle = '#4a5d70'; g.fillText('promptugal.news · 29 Nov 2026', 64, y + 4); y += 44;
    g.fillStyle = '#c9cfd4'; g.fillRect(64, y, PW - 128, 2); y += 34;
    // a picture block in the house colours: rows of server racks, drawn, not photographed
    const hy = y, hh = 470; g.fillStyle = NAVY2; g.fillRect(64, hy, PW - 128, hh);
    for (let r = 0; r < 5; r++) for (let k = 0; k < 9; k++) {
      const x = 96 + k * 96, yy = hy + 40 + r * 84; g.fillStyle = '#0b1a2a'; g.fillRect(x, yy, 80, 66);
      for (let j = 0; j < 4; j++) { g.fillStyle = rand() < 0.75 ? TEAL : AMBER; g.globalAlpha = 0.5 + rand() * 0.5; g.fillRect(x + 8, yy + 9 + j * 14, 10 + rand() * 46, 5); g.globalAlpha = 1; }
    }
    y = hy + hh + 50;
    g.fillStyle = '#9aa6b1'; for (let i = 0; y < PH - 60; i++) { const wl = i % 6 === 5 ? 0.55 : 0.92 - (i % 3) * 0.05; g.fillRect(64, y, (PW - 128) * wl, 16); y += i % 6 === 5 ? 64 : 34; }
  }
  const pageTex = keep(new THREE.CanvasTexture(page)); pageTex.colorSpace = THREE.SRGBColorSpace; pageTex.anisotropy = 4;
  const SW = 3.0, SH = SW * 9 / 16, VIS = (PW * 9 / 16) / PH; pageTex.repeat.set(1, VIS);
  const vwall = new THREE.Group(); set.add(vwall);
  const bezel = new THREE.Mesh(keep(new THREE.BoxGeometry(SW + 0.12, SH + 0.12, 0.08)), keep(new THREE.MeshStandardMaterial({ color: '#0a0f16', roughness: 0.4, metalness: 0.5 }))); bezel.position.z = -0.05; vwall.add(bezel);
  const screenMat = keep(new THREE.MeshBasicMaterial({ map: pageTex, color: 0xffffff }));
  const screen = new THREE.Mesh(keep(new THREE.PlaneGeometry(SW, SH)), screenMat); vwall.add(screen);
  const halo = new THREE.Mesh(keep(new THREE.PlaneGeometry(SW * 1.7, SH * 1.9)), keep(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uOn },
    vertexShader: VS, fragmentShader: 'uniform float uOn; varying vec2 vU; void main(){ vec2 p = (vU - 0.5) * vec2(1.7, 1.9); vec2 q = max(abs(p) - vec2(0.5), 0.0); float d = length(q); gl_FragColor = vec4(vec3(0.30, 0.42, 0.50) * exp(-d * d * 30.0) * 0.55 * uOn, 1.0); }' })));
  halo.position.z = -0.1; vwall.add(halo);

  // when the stakes come out of it, the wall stops showing the article: a plain navy screen with seven faint slots
  const stk = document.createElement('canvas'); stk.width = 1024; stk.height = 576;
  { const g = stk.getContext('2d'); g.fillStyle = NAVY2; g.fillRect(0, 0, 1024, 576);
    for (let i = 0; i < 7; i++) { g.strokeStyle = 'rgba(95,208,197,0.35)'; g.lineWidth = 4; g.setLineDash([14, 10]); g.strokeRect(70 + i * 128, 210, 100, 156); } }
  const stakesTex = keep(new THREE.CanvasTexture(stk)); stakesTex.colorSpace = THREE.SRGBColorSpace;

  // ---------- the HUD: every word, drawn on a 2D canvas each frame and laid over the 3D in one quad ----------
  const hudCv = document.createElement('canvas'), hud = hudCv.getContext('2d');
  const hudTex = keep(new THREE.CanvasTexture(hudCv)); hudTex.colorSpace = THREE.SRGBColorSpace; hudTex.minFilter = THREE.LinearFilter; hudTex.generateMipmaps = false;
  const hudScene = new THREE.Scene(), hudCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  hudScene.add(new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.MeshBasicMaterial({ map: hudTex, transparent: true, depthTest: false, depthWrite: false }))));

  const V3 = new THREE.Vector3();
  const project = (x, y, z, w, h) => { V3.set(x, y, z).project(stage.camera); return [(V3.x * 0.5 + 0.5) * w, (1 - (V3.y * 0.5 + 0.5)) * h]; };

  function txt(s, x, y, size, weight, color, align = 'left', spacing = 0) {
    hud.font = `${weight} ${size}px ${FONT}`; hud.fillStyle = color; hud.textAlign = align; hud.letterSpacing = spacing + 'px'; hud.fillText(s, x, y); hud.letterSpacing = '0px';
  }
  const tw = (s, size, weight, spacing = 0) => { hud.font = `${weight} ${size}px ${FONT}`; hud.letterSpacing = spacing + 'px'; const w = hud.measureText(s).width; hud.letterSpacing = '0px'; return w; };
  const wrap = (s, size, weight, maxW) => { const out = []; let line = ''; for (const wd of s.split(' ')) { const t2 = line ? line + ' ' + wd : wd; if (line && tw(t2, size, weight) > maxW) { out.push(line); line = wd; } else line = t2; } out.push(line); return out; };
  const rrect = (x, y, w, h, r) => { hud.beginPath(); hud.moveTo(x + r, y); hud.arcTo(x + w, y, x + w, y + h, r); hud.arcTo(x + w, y + h, x, y + h, r); hud.arcTo(x, y + h, x, y, r); hud.arcTo(x, y, x + w, y, r); hud.closePath(); };

  function mark(x, y, size) { // "PrompTugal.news", left baseline at x, y
    hud.textBaseline = 'alphabetic';
    const w1 = tw('PrompTugal', size, 800, -size * 0.02); txt('PrompTugal', x, y, size, 800, INK, 'left', -size * 0.02); txt('.news', x + w1, y, size, 800, AMBER, 'left', -size * 0.02);
    return w1 + tw('.news', size, 800, -size * 0.02);
  }

  // tt: the ticker's own clock; lead: how far in from the label the first item starts, so it begins whole
  function ticker(tt, W, H, items, P) {
    const bh = P.tickH, y0 = H - bh;
    hud.fillStyle = '#050a11'; hud.fillRect(0, y0, W, bh); hud.fillStyle = AMBER; hud.fillRect(0, y0, W, 2);
    const lab = 'THE LATEST', ls = P.tickS * 0.78, lw = tw(lab, ls, 800, 1.5) + 28;
    hud.save(); hud.beginPath(); hud.rect(lw, y0, W - lw, bh); hud.clip();
    const parts = items.map(([d, s]) => [d + ' · ', s]), sep = 64;
    const widths = parts.map(([d, s]) => tw(d, P.tickS, 700) + tw(s, P.tickS, 500) + sep), total = widths.reduce((a, b) => a + b, 0);
    const lead = 70, off = tt * P.crawl; let x = lw + 24 + lead - off;
    while (x + total < lw) x += total;   // skip whole cycles that have gone by
    const by = y0 + bh / 2 + P.tickS * 0.36;
    for (let n = 0; x < W && n < 40; n++) {
      const i = ((n % parts.length) + parts.length) % parts.length, [d, s] = parts[i], dw = tw(d, P.tickS, 700);
      if (x + widths[i] > lw) { txt(d, x, by, P.tickS, 700, AMBER); txt(s, x + dw, by, P.tickS, 500, INK); const mx = x + widths[i] - sep / 2; hud.fillStyle = TEAL; hud.beginPath(); hud.arc(mx, y0 + bh / 2, 4, 0, Math.PI * 2); hud.fill(); }
      x += widths[i];
    }
    hud.restore();
    hud.fillStyle = TEAL; hud.fillRect(0, y0 + 2, lw, bh - 2); txt(lab, 14, by, ls, 800, NAVY, 'left', 1.5);
  }

  function persistent(W, H, P, bug) {
    const gw = P.portrait ? W * 0.9 : W * 0.42, gr = hud.createLinearGradient(0, 0, gw, 0); gr.addColorStop(0, 'rgba(5,10,17,0.72)'); gr.addColorStop(0.7, 'rgba(5,10,17,0.45)'); gr.addColorStop(1, 'rgba(5,10,17,0)');
    hud.fillStyle = gr; hud.fillRect(0, 0, P.portrait ? W : gw, P.bugY + P.aiS * 2 + 40);
    if (bug) mark(P.m, P.bugY, P.bugS);
    txt(AI_LABEL, P.m, P.bugY + P.aiS + 12, P.aiS, 600, INK);
    txt(LIB_LABEL, P.m, P.bugY + P.aiS * 2 + 22, P.libS, 500, SOFT);
    const cw = tw(CLOCK, P.clockS, 700, 1), cx = W - P.m, cy = P.clockY;
    hud.fillStyle = 'rgba(5,10,17,0.72)'; hud.fillRect(cx - cw - 16, cy - P.clockS - 6, cw + 32, P.clockS + 18);
    hud.fillStyle = AMBER; hud.fillRect(cx - cw - 16, cy - P.clockS - 6, 4, P.clockS + 18);
    txt(CLOCK, cx + 4, cy + 2, P.clockS, 700, INK, 'right', 1);
  }

  // the stakes as a picture: seven open slots; the amber chip aims at one of them (a bid, not a win)
  function slots(x, y, w, h, shown, chipK, label, chipS, chipY) {
    const gap = Math.round(w * 0.022), sw = (w - gap * 6) / 7, aim = 3;
    for (let i = 0; i < 7; i++) {
      const k = outBack(clamp(shown - i)); if (k <= 0) continue;
      const cx = x + i * (sw + gap) + sw / 2, cy = y + h / 2, ww = sw * k, hh = h * k;
      const hot = i === aim && chipK > 0.5;
      hud.fillStyle = hot ? 'rgba(255,200,87,0.12)' : 'rgba(95,208,197,0.07)'; rrect(cx - ww / 2, cy - hh / 2, ww, hh, 8); hud.fill();
      hud.save(); hud.setLineDash([9, 7]); hud.lineWidth = 3; hud.strokeStyle = hot ? AMBER : TEAL; rrect(cx - ww / 2, cy - hh / 2, ww, hh, 8); hud.stroke(); hud.restore();
      hud.fillStyle = hot ? 'rgba(255,200,87,0.6)' : 'rgba(95,208,197,0.45)';
      for (let j = 0; j < 3; j++) hud.fillRect(cx - ww * 0.28, cy - hh * 0.22 + j * hh * 0.2, ww * 0.56 * k, Math.max(2, h * 0.05));
    }
    if (chipK <= 0) return;
    const cw = tw(label, chipS, 700) + chipS * 1.4, ch = chipS * 1.6, ax = x + aim * (sw + gap) + sw / 2;
    const cxL = clamp(ax - cw / 2, x, x + w - cw), yy = chipY + (1 - chipK) * 24;
    hud.save(); hud.globalAlpha *= clamp(chipK * 1.5);
    hud.strokeStyle = AMBER; hud.lineWidth = 3; hud.beginPath(); hud.moveTo(ax, yy); hud.lineTo(ax, y + h + 6); hud.stroke();
    hud.fillStyle = AMBER; hud.beginPath(); hud.moveTo(ax - 8, y + h + 14); hud.lineTo(ax + 8, y + h + 14); hud.lineTo(ax, y + h + 3); hud.closePath(); hud.fill();
    rrect(cxL, yy, cw, ch, ch / 2); hud.fill(); txt(label, cxL + chipS * 0.7, yy + ch / 2 + chipS * 0.36, chipS, 700, NAVY);
    hud.restore();
  }

  function cover(W, H, P) {
    const C = P.cover;
    hud.fillStyle = 'rgba(11,20,32,0.95)'; hud.fillRect(0, 0, W, H);
    const g = hud.createRadialGradient(W / 2, C.y + C.h * 0.55, 20, W / 2, C.y + C.h * 0.55, C.w * 0.8); g.addColorStop(0, 'rgba(255,200,87,0.10)'); g.addColorStop(1, 'rgba(255,200,87,0)'); hud.fillStyle = g; hud.fillRect(0, 0, W, H);
    const lines = wrap(COVER, C.headS, 800, C.w); let y = C.y + C.headS;
    for (const l of lines) { txt(l, W / 2, y, C.headS, 800, INK, 'center', -C.headS * 0.01); y += C.headS * 1.12; }
    slots(C.x, y + C.gap - C.headS * 0.5, C.w, C.slotH, 7, 1, 'Iberian bid', C.chipS, y + C.gap - C.headS * 0.5 + C.slotH + 26);
    const my = C.y + C.h; const mw = tw('PrompTugal.news', C.markS, 800, -C.markS * 0.02);
    mark(W / 2 - mw / 2, my - P.aiS - 14, C.markS); txt(AI_LABEL, W / 2, my, P.aiS, 600, SOFT, 'center');
  }

  function coldOpen(t, W, H, P) {
    const k = outBack(prog(t, T_MARK[0], T_MARK[1])), e = ease(prog(t, T_SETTLE[0], T_SETTLE[1]));
    const sa = (1 - e) * clamp(k * 1.4), sg = hud.createRadialGradient(W / 2, P.markY, 10, W / 2, P.markY, Math.max(W, 600) * 0.55);
    sg.addColorStop(0, `rgba(5,10,17,${0.78 * sa})`); sg.addColorStop(1, 'rgba(5,10,17,0)'); hud.fillStyle = sg; hud.fillRect(0, 0, W, H);
    const big = P.markS, size = lerp(big, P.bugS, e), mw = tw('PrompTugal.news', big, 800, -big * 0.02) * size / big;
    const x = lerp(W / 2 - mw / 2, P.m, e), y = lerp(P.markY, P.bugY, e) + (1 - k) * 40;
    hud.save(); hud.globalAlpha = clamp(k * 1.4); mark(x, y, size); hud.restore();
    const rw = mw * sstep(prog(t, T_MARK[0] + 0.3, T_MARK[1] + 0.3)) * (1 - e); hud.fillStyle = AMBER; hud.fillRect(W / 2 - rw / 2, P.markY + 22, rw, 5);
    const la = sstep(prog(t, T_LINE, T_LINE + 0.4)) * (1 - sstep(prog(t, T_SETTLE[0] - 0.15, T_SETTLE[0] + 0.15)));
    hud.globalAlpha = la; txt('The latest · Sunday 29 November 2026', W / 2, P.markY + 30 + P.lineS * 1.35 + (1 - la) * 12, P.lineS, 500, INK, 'center'); hud.globalAlpha = 1;
  }

  function lowerThird(t, W, H, P) {
    const k = ease(prog(t, T_LOWER, T_LOWER + 0.3)); if (k <= 0) return;
    const x = P.m, yb = P.ltBottom, h1 = P.ltS * 1.55, h2 = P.lt2S * 1.7, title = "Portugal's AI gigafactory plan", ctr = '1 of 5';
    const tW = tw(title, P.ltS, 700), cW = tw(ctr, P.lt2S, 700), avail = W - 2 * P.m, inTop = tW + cW + 76 <= avail;
    const w = Math.min(avail, inTop ? tW + cW + 76 : tW + 40), w2 = inTop ? Math.max(tw('29 Nov · PrompTugal.news', P.lt2S, 500) + 40, w * 0.7) : w;
    hud.save(); hud.beginPath(); hud.rect(x, yb - h1 - h2 - 4, Math.max(w, w2) * k, h1 + h2 + 8); hud.clip();
    hud.fillStyle = AMBER; hud.fillRect(x, yb - h1 - h2, w, h1);
    txt(title, x + 20, yb - h2 - h1 / 2 + P.ltS * 0.36, P.ltS, 700, NAVY);
    hud.fillStyle = 'rgba(11,20,32,0.95)'; hud.fillRect(x, yb - h2, w2, h2);
    txt('29 Nov · PrompTugal.news', x + 20, yb - h2 / 2 + P.lt2S * 0.36, P.lt2S, 500, INK);
    if (inTop) { hud.fillStyle = 'rgba(11,20,32,0.25)'; hud.fillRect(x + w - cW - 38, yb - h2 - h1 + 9, 1.5, h1 - 18); txt(ctr, x + w - 18, yb - h2 - h1 / 2 + P.lt2S * 0.36, P.lt2S, 700, NAVY, 'right'); }
    else txt(ctr, x + w2 - 18, yb - h2 / 2 + P.lt2S * 0.36, P.lt2S, 700, AMBER, 'right');
    hud.restore();
  }

  // one panel grows out of the wall at 7.6 s: the stakes first, then (from 14.8 s) the timeline
  function panel(t, W, H, P, wallRect) {
    const k = ease(prog(t, T_STAKES, T_STAKES + 0.55)); if (k <= 0) return;
    const R1 = P.panel, r = { x: lerp(wallRect.x, R1.x, k), y: lerp(wallRect.y, R1.y, k), w: lerp(wallRect.w, R1.w, k), h: lerp(wallRect.h, R1.h, k) };
    hud.save(); hud.globalAlpha = clamp(k * 2);
    hud.fillStyle = NAVY; hud.fillRect(r.x, r.y, r.w, r.h); hud.fillStyle = AMBER; hud.fillRect(r.x, r.y, 6, r.h);
    hud.strokeStyle = 'rgba(95,208,197,0.35)'; hud.lineWidth = 1.5; hud.strokeRect(r.x + 0.75, r.y + 0.75, r.w - 1.5, r.h - 1.5);
    hud.beginPath(); hud.rect(r.x, r.y, r.w, r.h); hud.clip();
    const px = R1.x + 32, avail = R1.w - 64, sp = P.portrait ? 1.35 : 1;
    // the stakes
    const out = sstep(prog(t, T_TL, T_TL + 0.35)), sA = sstep(prog(t, T_STAKES + 0.3, T_STAKES + 0.7)) * (1 - out);
    if (sA > 0) {
      hud.save(); hud.globalAlpha = sA; hud.translate(0, -out * 30);
      let y = R1.y + 14 + P.headS;
      const Q = P.gaps; txt(STAKES.head, px, y, P.headS, 700, INK); y += Q[0];
      const sh = P.slotH, shown = clamp((t - (T_STAKES + 0.7)) / 0.15, 0, 7);
      slots(px, y, avail, sh, shown, sstep(prog(t, T_STAKES + 2.0, T_STAKES + 2.5)), STAKES.bid, P.chipS, y + sh + Q[1]);
      y += sh + Q[1] + P.chipS * 1.6 + Q[2];
      const a1 = sstep(prog(t, T_STAKES + 3.0, T_STAKES + 3.4)); hud.globalAlpha = sA * a1;
      const ml = wrap(STAKES.money, P.bodyS, 600, avail - 18), y0m = y;
      for (const l of ml) { y += P.bodyS * Q[3]; txt(l, px + 18, y, P.bodyS, 600, INK); }
      hud.fillStyle = AMBER; hud.fillRect(px, y0m + P.bodyS * 0.25, 5, y - y0m);
      y += Q[2];
      for (const [s, tA] of [[STAKES.c1, T_STAKES + 4.0], [STAKES.c2, T_STAKES + 4.8]]) {
        hud.globalAlpha = sA * sstep(prog(t, tA, tA + 0.4));
        // "Not confirmed" carries the same weight as the figures (journalist, 29 Nov); the other caveat stays a note
        const big = s === STAKES.c2, fs = big ? P.bodyS : P.noteS, fw = big ? 600 : 500, fc = big ? INK : SOFT;
        wrap(s, fs, fw, avail - 18).forEach((l, i) => { y += fs * Q[4]; if (!i) { hud.strokeStyle = fc; hud.lineWidth = 2; hud.beginPath(); hud.arc(px + 6, y - fs * 0.35, 5, 0, Math.PI * 2); hud.stroke(); } txt(l, px + 18, y, fs, fw, fc); });
      }
      hud.restore();
    }
    // the timeline
    const T0 = T_TL + 0.15, a = sstep(prog(t, T0, T0 + 0.4));
    if (a > 0) {
      hud.globalAlpha = a; const S = P.headS;
      txt('EuroHPC, the EU’s supercomputing body', px, R1.y + 14 + S + (1 - a) * 20, S, 700, INK);
      const ly = R1.y + R1.h * 0.5, x0 = px + 14, x2 = R1.x + R1.w - 46, x1 = lerp(x0, x2, 0.27);
      const f1 = ease(prog(t, T0 + 0.6, T0 + 1.4)), f2 = ease(prog(t, T0 + 1.4, T0 + 2.8));
      hud.fillStyle = 'rgba(244,241,232,0.16)'; hud.fillRect(x0, ly - 2, x2 - x0, 4);
      hud.fillStyle = AMBER; hud.fillRect(x0, ly - 3, (x1 - x0) * f1, 6);
      // still waiting: the dashed part crawls towards the decision, which does not arrive inside the scene
      if (f2 > 0) { hud.save(); hud.strokeStyle = TEAL; hud.lineWidth = 4; hud.setLineDash([12, 10]); hud.lineDashOffset = -t * 14; hud.beginPath(); hud.moveTo(x1, ly); hud.lineTo(lerp(x1, x2, f2), ly); hud.stroke(); hud.restore(); }
      const s0 = outBack(prog(t, T0 + 0.45, T0 + 0.8)), s1 = outBack(prog(t, T0 + 1.3, T0 + 1.65)), s2 = outBack(prog(t, T0 + 2.6, T0 + 2.95));
      if (s0 > 0) { hud.beginPath(); hud.arc(x0, ly, 11 * s0, 0, Math.PI * 2); hud.fillStyle = AMBER; hud.fill(); }
      if (s1 > 0) { hud.fillStyle = INK; hud.fillRect(x1 - 1.5, ly - 22 * s1, 3, 44 * s1); }
      if (s2 > 0) {
        const pu = prog(t, 18.9, 19.6), bump = Math.sin(Math.PI * pu);
        hud.beginPath(); hud.arc(x2, ly, 11 * s2 * (1 + 0.25 * bump), 0, Math.PI * 2); hud.fillStyle = NAVY; hud.fill(); hud.strokeStyle = TEAL; hud.lineWidth = 4; hud.stroke();
        if (pu > 0 && pu < 1) { hud.save(); hud.globalAlpha = a * (1 - pu); hud.lineWidth = 3; hud.beginPath(); hud.arc(x2, ly, 11 + 30 * pu, 0, Math.PI * 2); hud.stroke(); hud.restore(); }
      }
      hud.globalAlpha = a * clamp(s0); txt('Call closed: 12 November', x0 - 12, ly - 26, P.bodyS, 600, AMBER);
      hud.globalAlpha = a * clamp(s1); txt('29 Nov', x1, ly + 24 + P.noteS, P.noteS, 600, INK, 'center');
      hud.globalAlpha = a * clamp(s2); txt('Selection expected: early 2027', x2 + 12, ly + 66 + P.bodyS, P.bodyS, 600, TEAL, 'right');
    }
    hud.restore();
    // the sources, under the panel
    const sa = sstep(prog(t, T_STAKES + 0.5, T_STAKES + 0.9)); if (sa <= 0) return;
    hud.save(); hud.globalAlpha = sa; let y = R1.y + R1.h + 8;
    const ls = wrap(SOURCES, P.srcS, 500, R1.w - 24);
    hud.fillStyle = 'rgba(5,10,17,0.8)'; hud.fillRect(R1.x, y, R1.w, ls.length * P.srcS * 1.25 + 12);
    for (const l of ls) { y += P.srcS * 1.25; txt(l, R1.x + 14, y - 2, P.srcS, 500, SOFT); }
    hud.restore();
  }

  const LAYOUT = {
    land: { portrait: false, m: 40, bugY: 68, bugS: 40, aiS: 20, libS: 16, clockS: 24, clockY: 58, markS: 92, markY: 330, lineS: 30,
      tickH: 50, tickS: 26, crawl: 80, ltBottom: 612, ltS: 34, lt2S: 26,
      panel: { x: 40, y: 136, w: 720, h: 294 }, headS: 30, slotH: 40, chipS: 24, bodyS: 26, noteS: 24, srcS: 26, gaps: [12, 12, 8, 1.1, 1.2],
      cover: { x: 352, y: 150, w: 576, h: 410, headS: 52, slotH: 80, chipS: 30, gap: 30, markS: 30 } },
    port: { portrait: true, m: 32, bugY: 70, bugS: 40, aiS: 20, libS: 16, clockS: 24, clockY: 176, markS: 70, markY: 820, lineS: 28,
      tickH: 64, tickS: 26, crawl: 80, ltBottom: 1090, ltS: 34, lt2S: 26,
      panel: { x: 32, y: 214, w: 656, h: 420 }, headS: 30, slotH: 80, chipS: 26, bodyS: 28, noteS: 26, srcS: 26, gaps: [20, 22, 16, 1.2, 1.3],
      cover: { x: 48, y: 300, w: 624, h: 680, headS: 64, slotH: 150, chipS: 34, gap: 70, markS: 34 } },
  };

  const shot = (S, A, B, k) => ({ pos: L3(S[A][0], S[B][0], k), look: L3(S[A][1], S[B][1], k), fov: lerp(S[A][2], S[B][2], k) });
  const coldShot = (t, S) => shot(S, 'cold0', 'cold1', sstep(prog(t, T_COVER, T_WIPE[1])));
  const deskShot = (t, S) => t < T_CUT ? shot(S, 'a0', 'a1', ease(prog(t, T_DESK, T_CUT))) : shot(S, 'b0', 'b1', ease(prog(t, T_CUT, SECONDS)));

  function render(t0, w, h) {
    let t = reduced ? 17 : clamp(t0, 0, SECONDS);
    const cov = t < T_COVER; t = Math.max(t, T_COVER);   // the cover is held still: nothing moves before 0.5 s
    const portrait = h > w, o = portrait ? 'port' : 'land', P = LAYOUT[o], S = SHOTS[o], WL = WALL[o], director = directors[o];
    stage.setSize(w, h);
    if (hudCv.width !== w || hudCv.height !== h) { hudCv.width = w; hudCv.height = h; }
    const on = lerp(0.18, 1, sstep(prog(t, T_LIGHTS[0], T_LIGHTS[1]))); uOn.value = on;
    for (const l of lights) l.o.intensity = l.base * lerp(0.35, 1, on);
    for (const m of pillars) m.opacity = 0.15 + 0.7 * on;
    // the wall: dark until it switches on, the article until the stakes, then a plain screen behind the panel
    const sOn = t < T_SCREEN ? 0 : t < T_SCREEN + 0.07 ? 0.7 : t < T_SCREEN + 0.13 ? 0.2 : 1;
    screenMat.map = t < T_STAKES + 0.3 ? pageTex : stakesTex;
    screenMat.color.setScalar(sOn * (1 - 0.3 * sstep(prog(t, T_STAKES, T_STAKES + 0.6))));
    pageTex.offset.set(0, 1 - VIS - lerp(0, 150, ease(prog(t, 3.0, T_CUT))) / PH);
    vwall.position.set(...WL.pos); vwall.rotation.set(0, WL.rotY, 0);
    floorMat.uniforms.uWall.value.set(WL.pos[0], WL.pos[2]);

    const f = director.frame(t);
    const inWipe = t > T_WIPE[0] && t < T_WIPE[1], wk = prog(t, T_WIPE[0], T_WIPE[1]), bar = Math.round(w * 0.14);
    const split = Math.max(0, Math.round(lerp(-bar, w + bar, wk)));
    if (inWipe) {
      renderer.setScissorTest(true);
      stage.setCamera(deskShot(t, S)); renderer.setScissor(0, 0, split, h); stage.render(f.poses, f.springs, t);
      stage.setCamera(coldShot(t, S)); renderer.setScissor(split, 0, w - split, h); stage.render(f.poses, f.springs, t);
      renderer.setScissorTest(false);
    } else { stage.setCamera(t < T_DESK ? coldShot(t, S) : deskShot(t, S)); stage.render(f.poses, f.springs, t); }

    // ---- HUD ----
    hud.setTransform(1, 0, 0, 1, 0, 0); hud.clearRect(0, 0, w, h); hud.textBaseline = 'alphabetic'; hud.globalAlpha = 1;
    const tickOpen = () => ticker(t - T_COVER, w, h, TICK_OPEN, P);
    const drawCover = () => { cover(w, h, P); persistent(w, h, P, true); tickOpen(); };
    const drawOpen = () => { coldOpen(t, w, h, P); persistent(w, h, P, false); tickOpen(); };
    const drawDesk = () => {
      stage.setCamera(deskShot(t, S)); stage.camera.updateMatrixWorld();
      const c = WL.pos, cr = Math.cos(WL.rotY), sr = Math.sin(WL.rotY), hx = SW / 2, hy = SH / 2;
      const pts = [[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]].map(([a, b]) => project(c[0] + a * cr, c[1] + b, c[2] - a * sr, w, h));
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
      const wr = { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
      panel(t, w, h, P, wr); lowerThird(t, w, h, P); persistent(w, h, P, true); ticker(t - T_WIPE[0], w, h, TICK_DESK, P);
    };
    const wipeBetween = (k, left, right) => {
      const sx = Math.max(0, Math.round(lerp(-bar, w + bar, k)));
      hud.save(); hud.beginPath(); hud.rect(sx, 0, w, h); hud.clip(); right(); hud.restore();
      hud.save(); hud.beginPath(); hud.rect(0, 0, sx, h); hud.clip(); left(); hud.restore();
      hud.fillStyle = AMBER; hud.fillRect(sx - bar, 0, bar, h); hud.fillStyle = TEAL; hud.fillRect(sx - 6, 0, 6, h);
    };
    if (cov) drawCover();
    else if (t < W_COVER[1]) wipeBetween(prog(t, W_COVER[0], W_COVER[1]), drawOpen, drawCover);
    else if (inWipe) wipeBetween(wk, drawDesk, drawOpen);
    else if (t < T_DESK) drawOpen();
    else drawDesk();
    hudTex.needsUpdate = true;
    renderer.autoClear = false; renderer.render(hudScene, hudCam); renderer.autoClear = true;
  }

  function dispose() { for (const d of disposables) d.dispose(); scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.dispose) o.material.dispose(); }); renderer.dispose(); }
  return { render, dispose };
}
