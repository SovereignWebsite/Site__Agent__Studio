// "How one film was made", scene 2: the cell and its three repositories. First the cell: one amber light (the owner) at
// the centre and the seven agents of the cell as lights around it, each under its name and its lane. Fine threads of
// light (messages) run between them. As the voice names a lane, the owner leans toward that agent and a thread runs out
// to it: one person thinking across many lanes. For "the sprint" the film lead's light runs across the other lanes, and
// a small helper light is started beside it for one job, then fades. Then the cell gathers into a small cluster of
// lights and the three repositories come in as they are named: the factory (its line reaches the cluster), the studio
// (it feeds the same line) and the cell, whose block forms round the cluster with the files it keeps. Under it all, faint
// ground: stars, a dark plain and a river, as in the film this one explains. Names, lanes, helpers, repositories and
// versions are read from ../mk-data/data.js (real data, 29 Nov 2026). Everything is laid out in pixels under an
// orthographic camera, one layout per orientation.
// A lab scene component (see ../harness.js for the contract). render(t) is a pure function of t. Apache-2.0. By c.productions.
import { DATA } from '../mk-data/data.js';

export const meta = {
  id: 'mk-cell',
  title: 'How one film was made: the cell',
  beat: 'One amber light thinks across the lanes of seven agents and a helper is started for one job; then the cell gathers into its own repository, made by the factory and fed by the studio.',
  seconds: 20,
  sources: [
    { title: "The cell's repository", url: 'https://github.com/SovereignWebsite/AgileCell__Video__SSC-Folk-Heritage' },
    { title: "The studio's repository", url: 'https://github.com/SovereignWebsite/Site__Agent__Studio' },
  ],
};

const FONT = '"SSC Inter", Inter, system-ui, sans-serif';
const PAPER = '#f3ead8', SECOND = '#c3c9d6', LANE_T = '#9aa3b8', GREEN_T = '#b9d9a8', AMBER_T = '#f2b45a', SILVER_T = '#c9d3d9';
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const AMBER = hex('#f2b45a'), SILVER = hex('#c9d3d9'), GREEN = hex('#b9d9a8'), WARM = hex('#f3ead8');
const LINE_PX = 36, TITLE_PX = 58;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const s5 = (x) => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k;
const win = (t, a, b, f = 0.5) => clamp(Math.min((t - a) / f, (b - t) / f));
function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// The lane of each agent in two or three words, shortened from its lane in DATA.agents.
const LANE = {
  'c.maestro': 'the big picture', 'conductor.c': 'who works where', 'factory.c': 'repos, websites', 'design.c': 'palette and type',
  'journalist@newsroom': 'the words', 'c.productions': 'studio player', 'c.productions-ssc': 'runs the sprint',
};
// When the voice names a lane (seconds).
const NAMED = { 'c.maestro': 6.0, 'design.c': 7.0, 'journalist@newsroom': 8.0, 'c.productions-ssc': 9.0 };
const AGENTS = DATA.agents.map((a) => a.id);
const LEAD = 'c.productions-ssc';
// "Helpers are started for single jobs": the film lead's first helper in DATA.subagents (a scene-smith).
const HELPER = `${DATA.subagents[0].id.split(' ')[0]}: one job`;
const REPO = {}; for (const r of DATA.repos) REPO[r.id.startsWith('AgileCell') ? 'cell' : r.id.startsWith('Site') ? 'studio' : 'factory'] = r.id;
const ROLE = { factory: 'the factory', studio: 'the studio', cell: 'the cell' };
const DETAIL = { studio: 'player, scene lab, voice, render', factory: 'makes cells, repos, websites' };
// What each holds or made: the factory seeded the cell's repository with 33 files and made its website (timeline_cell,
// 16:31); the studio makes the scenes, the voice and the review frames; the cell keeps its own files and every version.
const CHIPS = { factory: ['33 files', 'website'], studio: ['scenes', 'voice MP3', 'frames'], cell: ['brief.md', 'backlog.json', 'board.json', ...DATA.versions.map((v) => v.v)] };
const T = { title: 0.5, sub: 2.5, born: 1.2, labels: 3.9, tour: [8.85, 10.0], helper: [10.0, 11.0], labOut: 10.5, gather: 10.9, factory: 11.5, studio: 14.0, cell: 17.0 };

// Layouts, in design pixels. Portrait: words below the top 8%, everything key above 840, the band from 68% to 80% kept
// free of bright light and the bottom 26% clear. Landscape: words below the top 8%, the bottom 20% clear.
const LAY = {
  port: {
    W: 720, H: 1280, hor: 0.70, title: [360, 136, 'c'], sub: [360, 194, 'c'], owner: [360, 572],
    agents: { 'c.maestro': [360, 340, 'c'], 'design.c': [40, 460, 'l'], 'conductor.c': [680, 460, 'r'], 'factory.c': [40, 580, 'l'], 'c.productions': [680, 580, 'r'], 'journalist@newsroom': [40, 700, 'l'], 'c.productions-ssc': [680, 810, 'r'] },
    helper: [490, 812, 470, 'r'],
    repo: { stack: true, x: [46, 706], y0: 250, gap: 12, detail: { studio: true }, rail: 26 },
  },
  land: {
    W: 1280, H: 720, hor: 0.82, title: [70, 94, 'l'], sub: [70, 148, 'l'], owner: [760, 405],
    agents: { 'c.maestro': [760, 205, 'c'], 'design.c': [290, 305, 'l'], 'conductor.c': [1230, 305, 'r'], 'factory.c': [290, 405, 'l'], 'c.productions': [1230, 405, 'r'], 'journalist@newsroom': [1230, 505, 'r'], 'c.productions-ssc': [290, 505, 'l'] },
    helper: [440, 507, 470, 'l'],
    repo: { stack: false, left: [40, 660], ys: { factory: 92, studio: 290 }, cell: [740, 1240, 92], gap: 0, detail: { studio: true, factory: true }, rail: 700 },
  },
};

async function loadInter() {
  try {
    await Promise.all([400, 600].map(async (w) => { const f = new FontFace('SSC Inter', `url(${new URL(`../newsreel-desk/fonts/inter-latin-${w}.woff2`, import.meta.url)}) format("woff2")`, { weight: String(w), style: 'normal' }); await f.load(); document.fonts.add(f); }));
  } catch (e) { /* falls back to system Inter or sans-serif */ }
}

const MAXS = 24;

export async function create({ canvas, THREE, reduced }) {
  await loadInter();
  const rnd = prng(20261129);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x12142e, 1); renderer.autoClear = false;
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  const scene = new THREE.Scene(), ortho = new THREE.OrthographicCamera(0, 720, 0, -1280, -10, 10);
  const quad = keep(new THREE.PlaneGeometry(2, 2)), unit = keep(new THREE.PlaneGeometry(1, 1));

  // ---- the field: night sky over faint ground, threads of light (segments) and blocks of light, in one shader
  const fU = {
    uRes: { value: new THREE.Vector2(720, 1280) }, uK: { value: 1 }, uPort: { value: 1 }, uHor: { value: 0.7 }, uT: { value: 0 },
    uSeg: { value: Array.from({ length: MAXS }, () => new THREE.Vector4()) }, uSegC: { value: Array.from({ length: MAXS }, () => new THREE.Vector4()) },
    uSegW: { value: Array.from({ length: MAXS }, () => new THREE.Vector2(1, 10)) },
    uBox: { value: Array.from({ length: 3 }, () => new THREE.Vector4()) }, uBoxC: { value: Array.from({ length: 3 }, () => new THREE.Vector4()) },
  };
  const LITGL = 'float litK(float y){ return uPort > 0.5 ? smoothstep(0.682, 0.655, y) : smoothstep(0.86, 0.79, y); }';
  const field = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ uniforms: fU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; uniform vec2 uRes; uniform float uK, uPort, uHor, uT;
      uniform vec4 uSeg[${MAXS}], uSegC[${MAXS}]; uniform vec2 uSegW[${MAXS}]; uniform vec4 uBox[3], uBoxC[3]; ${LITGL}
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      float sdBox(vec2 p, vec2 c, vec2 b, float r){ vec2 q = abs(p - c) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
      void main(){
        vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y), p = px / uK, uv = px / uRes;
        float hor = uHor * uRes.y;
        vec3 ind = vec3(0.071, 0.078, 0.18);
        vec3 c = mix(ind * 0.72, ind * 1.3, smoothstep(0.0, uHor, uv.y));
        c += vec3(0.949, 0.706, 0.353) * 0.05 * exp(-pow((hor - px.y) / (uRes.y * 0.06), 2.0));
        // faint stars above the horizon
        vec2 g = floor(px / 9.0); float s = step(0.994, h(g)); vec2 f = fract(px / 9.0) - 0.5;
        c += vec3(0.70, 0.74, 0.86) * s * smoothstep(0.22, 0.0, length(f)) * (0.12 + 0.3 * h(g + 3.1)) * smoothstep(hor, hor - 40.0, px.y);
        // faint ground: a dark plain of fields in perspective and a silver river bend, as in the film this explains
        float dy = px.y - hor;
        if (dy > 0.0) { float F = uRes.y * 0.47, z0 = F / dy, wx = (px.x - uRes.x * 0.5) * z0 / F, z = z0 + uT * 0.06;
          float row = floor(z / 0.46), rh = h(vec2(row, 3.1)); vec2 gg = vec2(wx / (0.55 + 0.8 * rh) + rh * 7.0, z / 0.46);
          vec2 id = floor(gg), ff = fract(gg); float hs = h(id);
          vec3 green = mix(vec3(0.20, 0.33, 0.22), vec3(0.42, 0.55, 0.38), hs * hs) * (0.55 + 0.3 * h(id + 5.0));
          vec2 e = min(ff, 1.0 - ff), bw = vec2(fwidth(gg.x), fwidth(gg.y));
          float bund = max(smoothstep(bw.x * 1.2 + 0.01, 0.01, e.x), smoothstep(bw.y * 1.2 + 0.015, 0.015, e.y));
          green = mix(green, vec3(0.05, 0.07, 0.08), bund * 0.6 * (1.0 - clamp((bw.x + bw.y) * 1.6, 0.0, 1.0)));
          float rx = 0.55 * sin(0.33 * z + 1.25) + 0.16 * sin(0.95 * z + 0.4) - 0.05, rw = 0.22 + 0.08 * sin(0.47 * z + 2.0);
          float dr = abs(wx - rx) - rw, aw = fwidth(dr) * 1.2 + 1e-4, water = smoothstep(aw, -aw, dr);
          float streak = pow(vn(vec2(wx * 2.6, z * 16.0 - uT * 1.1)), 3.0) * 0.6;
          vec3 river = vec3(0.788, 0.827, 0.851) * (0.7 + streak) * (0.45 + 0.55 * smoothstep(1.0, 10.0, z0));
          vec3 ground = mix(green, river, water);
          ground = mix(ground, ind * 1.3, 1.0 - exp(-z * 0.09));
          // faint: the ground is a floor for the scene, not a subject
          c = mix(c, mix(ind * 0.9, ground * 0.42 + ind * 0.5, 0.9), smoothstep(0.0, 2.0, dy));
        }
        vec3 L = vec3(0.0);
        for (int i = 0; i < ${MAXS}; i++){ vec4 S = uSegC[i]; if (S.w <= 0.0) continue;
          vec2 a = uSeg[i].xy, b = uSeg[i].zw, ab = b - a; float k = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-4), 0.0, 1.0);
          float d = length(p - a - ab * k); vec2 w = uSegW[i];
          L += S.rgb * S.w * (exp(-d * d / (w.x * w.x)) * 0.9 + exp(-d / w.y) * 0.2); }
        for (int i = 0; i < 3; i++){ vec4 B = uBoxC[i]; if (B.w <= 0.0) continue; vec4 R = uBox[i];
          vec2 cc = (R.xy + R.zw) * 0.5, hb = (R.zw - R.xy) * 0.5; float d = sdBox(p, cc, hb, 22.0);
          float edge = exp(-d * d / 2.2) * 0.85 + exp(-abs(d) / 14.0) * 0.20, fill = (1.0 - smoothstep(-2.0, 1.0, d)) * 0.08;
          L += B.rgb * B.w * (edge + fill); }
        c += L * litK(uv.y);
        vec2 vg = (uv - 0.5) * vec2(uRes.x / max(uRes.x, uRes.y), uRes.y / max(uRes.x, uRes.y)) * 1.7;
        c *= 1.0 - 0.3 * smoothstep(0.4, 0.95, length(vg));
        c += (h(gl_FragCoord.xy) - 0.5) * 2.0 / 255.0;
        gl_FragColor = vec4(c, 1.0); }` })));
  field.frustumCulled = false; field.renderOrder = 0; scene.add(field);

  // ---- every light is one point: owner, agents, helper, message comets, sparks on the line
  const NPTS = 768;
  const pos = new Float32Array(NPTS * 3), col = new Float32Array(NPTS * 3), siz = new Float32Array(NPTS), hal = new Float32Array(NPTS);
  const pGeo = keep(new THREE.BufferGeometry());
  const aPos = new THREE.BufferAttribute(pos, 3), aCol = new THREE.BufferAttribute(col, 3), aSiz = new THREE.BufferAttribute(siz, 1), aHal = new THREE.BufferAttribute(hal, 1);
  [aPos, aCol, aSiz, aHal].forEach((a) => a.setUsage(THREE.DynamicDrawUsage));
  pGeo.setAttribute('position', aPos); pGeo.setAttribute('color', aCol); pGeo.setAttribute('size', aSiz); pGeo.setAttribute('halo', aHal);
  const pU = { uH: { value: 1280 }, uPort: { value: 1 } };
  const points = new THREE.Points(pGeo, keep(new THREE.ShaderMaterial({ uniforms: pU, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec3 color; attribute float size, halo; varying vec3 vC; varying float vH, vCore;
      void main(){ gl_PointSize = clamp(size, 0.0, 256.0); vC = color; vH = halo; vCore = clamp(3.0 / max(size, 1.0), 0.06, 0.5); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `precision highp float; varying vec3 vC; varying float vH, vCore; uniform float uH, uPort; ${LITGL}
      void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard;
        float core = smoothstep(vCore * 1.6 + 0.06, vCore * 0.6, d), halo = exp(-d * d * 5.0) * vH * (1.0 - d * d);
        vec3 c = (vC * (core * 1.4 + halo) + vec3(1.0) * core * 0.35 * length(vC)) * litK(1.0 - gl_FragCoord.y / uH);
        gl_FragColor = vec4(c, 1.0); }` })));
  points.frustumCulled = false; points.renderOrder = 3; scene.add(points);

  // ---- words, drawn on canvas at twice the size
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
    const t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const c0 = document.createElement('canvas').getContext('2d');
  // runs: [[text, weight, colour]]; back: a soft dark pad behind; pill: a rounded chip outlined in that colour
  const words = (runs, px, { back = false, pill = null } = {}) => {
    const S = 2, fs = runs.map(([, w]) => `${w} ${px * S}px ${FONT}`);
    const ws = runs.map(([s], i) => { c0.font = fs[i]; return c0.measureText(s).width; });
    const padX = (pill ? px * 0.5 : px * 0.6) * S, cw = Math.ceil(ws.reduce((a, b) => a + b, 0) + padX * 2), ch = Math.ceil(px * S * (pill ? 1.32 : 1.9));
    const m = new THREE.Mesh(unit, keep(new THREE.MeshBasicMaterial({ map: tex(cw, ch, (g, w, h) => {
      if (back) { g.save(); g.filter = `blur(${px * 0.35 * S}px)`; g.fillStyle = 'rgba(10, 11, 30, 0.6)'; g.beginPath(); g.roundRect(px * 0.4 * S, px * 0.4 * S, w - px * 0.8 * S, h - px * 0.8 * S, px * 0.6 * S); g.fill(); g.restore(); }
      if (pill) { g.fillStyle = 'rgba(14, 16, 44, 0.9)'; g.beginPath(); g.roundRect(3, 3, w - 6, h - 6, (h - 6) / 2); g.fill(); g.strokeStyle = pill; g.lineWidth = 2.5 * S; g.stroke(); }
      g.textBaseline = 'middle'; if (!pill) { g.shadowColor = 'rgba(8, 9, 24, 0.9)'; g.shadowBlur = px * 0.4 * S; } let x = padX;
      runs.forEach(([s, wt, colr], i) => { g.font = fs[i]; g.fillStyle = colr; g.fillText(s, x, h / 2 + px * 0.06 * S); if (!pill) g.fillText(s, x, h / 2 + px * 0.06 * S); x += ws[i]; });
    }), transparent: true, depthTest: false, depthWrite: false })));
    m.frustumCulled = false; m.renderOrder = 6; m.visible = false; scene.add(m); m.userData = { w: cw / S, h: ch / S, pad: padX / S, tw: ws.reduce((a, b) => a + b, 0) / S }; return m; };

  const TX = {
    title: words([['Agile Cell', 600, PAPER]], TITLE_PX),
    sub: words([['one person ', 400, SECOND], ['thinking across it', 600, AMBER_T]], LINE_PX),
    name: Object.fromEntries(AGENTS.map((id) => [id, words([[id, 600, PAPER]], LINE_PX, { back: true })])),
    lane: Object.fromEntries(AGENTS.map((id) => [id, words([[LANE[id] || '', 400, LANE_T]], LINE_PX, { back: true })])),
    helper: words([[HELPER, 400, GREEN_T]], LINE_PX, { back: true }),
  };

  // ---- the repositories, laid out once per orientation: a block of lines (name on one line, broken only at underscores
  // when it does not fit; role; detail) with its chips packed to the right of the lines, extra chip lines below if needed
  const PADX = 16, LH = 40, CHIP_LH = 50, CHIP_GAP = 10;
  const breakName = (id, inner) => { const one = words([[id, 600, PAPER]], LINE_PX); if (one.userData.tw <= inner) return [one]; scene.remove(one);
    const parts = id.split('__'), out = []; let cur = '';
    for (let i = 0; i < parts.length; i++) { const piece = parts[i] + (i < parts.length - 1 ? '__' : ''); const tryS = cur + piece; c0.font = `600 ${LINE_PX}px ${FONT}`;
      if (cur && c0.measureText(tryS).width > inner) { out.push(cur); cur = piece; } else cur = tryS; }
    if (cur) out.push(cur); return out.map((s) => words([[s, 600, PAPER]], LINE_PX)); };
  const REP = {};
  for (const key of ['port', 'land']) {
    const chipMeshes = {}; for (const r of ['factory', 'studio', 'cell']) chipMeshes[r] = CHIPS[r].map((s, i) => words([[s, 600, PAPER]], LINE_PX, { pill: r === 'factory' ? GREEN_T : r === 'studio' ? SILVER_T : (i >= 3 ? GREEN_T : AMBER_T) }));
    const R = LAY[key].repo, out = {}; let yCursor = R.y0;
    for (const r of ['factory', 'studio', 'cell']) {
      const x0 = R.stack ? R.x[0] : r === 'cell' ? R.cell[0] : R.left[0], x1 = R.stack ? R.x[1] : r === 'cell' ? R.cell[1] : R.left[1];
      const y0 = R.stack ? yCursor : r === 'cell' ? R.cell[2] : R.ys[r], inner = x1 - x0 - PADX * 2;
      const lines = [];
      for (const m of breakName(REPO[r], inner)) lines.push({ m, dy: LH, chips: [] });
      lines.push({ m: words([[ROLE[r], 600, r === 'factory' ? GREEN_T : r === 'studio' ? SILVER_T : AMBER_T]], LINE_PX), dy: LH + 6, chips: [] });
      if (DETAIL[r] && R.detail[r]) lines.push({ m: words([[DETAIL[r], 400, SECOND]], LINE_PX), dy: LH, chips: [] });
      // pack the chips in order, right of each line's words
      const ch = chipMeshes[r].slice();
      for (const ln of lines) { let used = ln.m.userData.tw + 20; while (ch.length && used + ch[0].userData.w <= inner) { used += ch[0].userData.w + CHIP_GAP; ln.chips.push(ch.shift()); } }
      while (ch.length) { const ln = { m: null, dy: CHIP_LH, chips: [] }; let used = 0; while (ch.length && used + ch[0].userData.w <= inner) { used += ch[0].userData.w + CHIP_GAP; ln.chips.push(ch.shift()); } lines.push(ln); }
      for (const ln of lines) if (ln.m && ln.chips.length) ln.dy += 8;
      // the cell keeps its lights: the cluster sits at the left of its last line (a line of its own if that one is full)
      let cluster = null;
      if (r === 'cell') { let last = lines[lines.length - 1], free = inner - (last.m ? last.m.userData.tw : 0) - last.chips.reduce((a, c) => a + c.userData.w + CHIP_GAP, 0);
        if (last.m || free < 150) { last = { m: null, dy: 56, chips: [] }; lines.push(last); } else last.dy = 56; }
      let y = y0 + 22; for (const ln of lines) { y += ln.dy; ln.y = y - 18; }
      const y1 = y + 14;
      if (r === 'cell') { const last = lines[lines.length - 1]; cluster = [x0 + PADX + 56, last.y - 2, 38]; }
      out[r] = { x0, x1, y0, y1, lines, cluster };
      yCursor = y1 + (R.gap || 0);
    }
    REP[key] = out;
  }

  // ---- fixed seeds: drift of each light, the messages between them
  const drift = AGENTS.map(() => ({ ph: rnd() * 6.28, sp: 0.4 + rnd() * 0.4, ph2: rnd() * 6.28 }));
  const MSG = [];
  for (let k = 0; k < 24; k++) { const t0 = 2.6 + k * 0.27 + rnd() * 0.2; const a = Math.floor(rnd() * AGENTS.length); let b = Math.floor(rnd() * AGENTS.length); if (b === a) b = (a + 3) % AGENTS.length;
    const kind = rnd(); MSG.push({ t0, dur: 0.8 + rnd() * 0.35, a, b, kind: kind < 0.45 ? 'out' : kind < 0.75 ? 'in' : 'peer' }); }
  for (const id of Object.keys(NAMED)) MSG.push({ t0: NAMED[id] - 0.05, dur: 0.7, a: AGENTS.indexOf(id), b: -1, kind: 'out', big: true });
  const clusterPh = AGENTS.map((_, i) => (i / AGENTS.length) * Math.PI * 2 + rnd() * 0.25);
  const cMsg = Array.from({ length: 14 }, (_, k) => ({ t0: 12.0 + k * 0.58 + rnd() * 0.3, a: Math.floor(rnd() * AGENTS.length), out: rnd() < 0.5 }));

  const along = (pts, u) => { let total = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); total += l; }
    let d = clamp(u) * total; for (let i = 0; i < seg.length; i++) { if (d <= seg[i] || i === seg.length - 1) { const k = seg[i] > 0 ? clamp(d / seg[i]) : 0; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; } d -= seg[i]; } return pts[pts.length - 1]; };
  // each agent's light sits under its name and lane, inward of the words' start
  const home = (L, id) => { const [x, y, side] = L.agents[id]; return [side === 'c' ? x : side === 'l' ? x + 100 : x - 100, y]; };

  function render(time, w, h) {
    if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false); renderer.setViewport(0, 0, w, h);
    const t = reduced ? 19.5 : clamp(time, 0, meta.seconds), port = h >= w, key = port ? 'port' : 'land', L = LAY[key], k = w / L.W, RP = REP[key];
    renderer.clear();
    fU.uRes.value.set(w, h); fU.uK.value = k; fU.uPort.value = port ? 1 : 0; fU.uHor.value = L.hor; fU.uT.value = t; pU.uH.value = h; pU.uPort.value = port ? 1 : 0;

    const cellA = 1 - sstep((t - T.gather) / 0.8), labA = 1 - sstep((t - T.labOut) / 0.5), gather = s5((t - T.gather) / 1.3);
    const [qx, qy, qr] = RP.cell.cluster;

    // ---- where the lights are
    let lean = [0, 0];
    for (const id of Object.keys(NAMED)) { const hm = home(L, id), e = Math.exp(-Math.pow((t - NAMED[id] - 0.25) / 0.45, 2)) * 0.2; lean = [lean[0] + (hm[0] - L.owner[0]) * e, lean[1] + (hm[1] - L.owner[1]) * e]; }
    const own = [L.owner[0] + lean[0], L.owner[1] + lean[1]];
    const ownerAt = [lerp(own[0], qx, gather), lerp(own[1], qy, gather)];
    const tourPts = [home(L, LEAD), home(L, 'journalist@newsroom'), home(L, 'factory.c'), home(L, 'c.productions'), home(L, LEAD)];
    const tourU = (tt) => s5((tt - T.tour[0]) / (T.tour[1] - T.tour[0]));
    const agentAt = (id, tt = t) => { const i = AGENTS.indexOf(id), hm = home(L, id), d = drift[i];
      const appear = s5((tt - T.born - 0.25 - i * 0.18) / 0.8);
      let lx = hm[0] + 14 * Math.sin(tt * d.sp + d.ph), ly = hm[1] + 5 * Math.sin(tt * d.sp * 1.7 + d.ph2);
      if (id === LEAD && tt > T.tour[0] && tt < T.tour[1]) { const p = along(tourPts, tourU(tt)); lx = p[0]; ly = p[1]; }
      lx = lerp(L.owner[0], lx, appear); ly = lerp(L.owner[1], ly, appear);
      const a = clusterPh[i] + tt * 0.25, cx = qx + Math.cos(a) * qr, cy = qy + Math.sin(a) * qr * 0.8;
      return [lerp(lx, cx, gather), lerp(ly, cy, gather)]; };

    // ---- threads of light: one faint lane from the owner to each agent, warm when named; the line into the cell
    let ns = 0; const seg = (a, b, c, alpha, wc = 1.3, wh = 10) => { if (ns >= MAXS || alpha <= 0.001) return; fU.uSeg.value[ns].set(a[0], a[1], b[0], b[1]); fU.uSegC.value[ns].set(c[0], c[1], c[2], alpha); fU.uSegW.value[ns].set(wc, wh); ns++; };
    for (const id of AGENTS) { const i = AGENTS.indexOf(id), appear = sstep((t - T.born - 0.6 - i * 0.18) / 0.8), tn = NAMED[id];
      const lit = tn ? sstep((t - tn + 0.1) / 0.3) * (0.35 + 0.65 * Math.exp(-Math.max(0, t - tn - 0.3) / 0.7)) : 0;
      seg(own, agentAt(id), SILVER.map((v, j) => lerp(v, WARM[j], lit)), (0.07 + 0.55 * lit) * appear * cellA, 1.0 + lit * 0.6, 8); }
    // the line: from the factory (then the studio) along a rail into the cluster, which the cell's block will hold
    const F = RP.factory, S = RP.studio, C = RP.cell, rx = L.repo.rail;
    const fy = (F.y0 + F.y1) / 2, sy = (S.y0 + S.y1) / 2;
    const fx = L.repo.stack ? F.x0 : F.x1, sx = L.repo.stack ? S.x0 : S.x1;
    const railF = [[fx, fy], [rx, fy], [rx, qy], [qx - qr - 14, qy]], railS = [[sx, sy], [rx, sy]];
    const gF = s5((t - T.factory - 0.5) / 0.9), gS = s5((t - T.studio - 0.5) / 0.5);
    const drawPath = (pts, g, c) => { if (g <= 0) return; let total = 0; const ls = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); ls.push(l); total += l; }
      let d = g * total; for (let i = 1; i < pts.length && d > 0; i++) { const kk = clamp(d / ls[i - 1]); seg(pts[i - 1], [lerp(pts[i - 1][0], pts[i][0], kk), lerp(pts[i - 1][1], pts[i][1], kk)], c, 0.6, 1.3, 9); d -= ls[i - 1]; } };
    drawPath(railF, gF, GREEN); drawPath(railS, gS, SILVER);
    for (let i = ns; i < MAXS; i++) fU.uSegC.value[i].set(0, 0, 0, 0);
    // blocks: each comes in only as the voice names it
    const bA = { factory: sstep((t - T.factory) / 0.6), studio: sstep((t - T.studio) / 0.6), cell: sstep((t - T.cell) / 0.7) };
    ['factory', 'studio', 'cell'].forEach((r, i) => { const B = RP[r]; fU.uBox.value[i].set(B.x0, B.y0, B.x1, B.y1);
      const colr = r === 'factory' ? GREEN : r === 'studio' ? SILVER : AMBER; fU.uBoxC.value[i].set(colr[0], colr[1], colr[2], bA[r] * 0.8); });

    // ---- lights
    let n = 0; const put = (x, y, c, s, hl, b = 1) => { if (n >= NPTS || b <= 0.001) return; pos[n * 3] = x * k; pos[n * 3 + 1] = -y * k; pos[n * 3 + 2] = 0; col[n * 3] = c[0] * b; col[n * 3 + 1] = c[1] * b; col[n * 3 + 2] = c[2] * b; siz[n] = s * k; hal[n] = hl; n++; };
    const comet = (pathPts, u, colr, bright, len = 26, spread = 0.13) => { for (let j = 0; j < len; j++) { const uu = u - (j / len) * spread; if (uu < 0 || uu > 1) continue; const p = along(pathPts, uu), f = 1 - j / len; put(p[0], p[1], colr, (6 + 10 * f * f), 0.9, bright * 0.7 * Math.pow(f, 1.2)); } };
    if (cellA > 0.01) for (const m of MSG) { const u = (t - m.t0) / m.dur; if (u < 0 || u > 1.15) continue;
      const pa = agentAt(AGENTS[m.a]); let pts, colr;
      if (m.kind === 'peer') { pts = [pa, own, agentAt(AGENTS[m.b])]; colr = SILVER; }
      else if (m.kind === 'out') { pts = [own, pa]; colr = AMBER; } else { pts = [pa, own]; colr = SILVER; }
      comet(pts, s5(u) * 1.12, colr, (m.big ? 1.3 : 0.8) * (1 - clamp((u - 1) / 0.15)) * cellA, m.big ? 34 : 24, m.big ? 0.24 : 0.16); }
    // the sprint: the lead's light runs across the other lanes and leaves a warm trail
    if (t > T.tour[0] && t < T.tour[1] + 0.4) { const u = tourU(t); for (let j = 1; j < 40; j++) { const uu = u - j * 0.006; if (uu < 0) break; const p = along(tourPts, uu), f = 1 - j / 40;
      put(p[0], p[1], WARM, 6 + 12 * f, 0.9, 0.75 * f * (1 - sstep((t - T.tour[1]) / 0.4))); } }
    // threads inside the cluster, and sparks running along the line into it
    if (gather > 0.5) for (const m of cMsg) { const u = (t - m.t0) / 0.7; if (u < 0 || u > 1.1) continue; const pa = agentAt(AGENTS[m.a]);
      comet(m.out ? [ownerAt, pa] : [pa, ownerAt], s5(u) * 1.1, m.out ? AMBER : SILVER, 0.5 * (1 - clamp((u - 1) / 0.1)), 14, 0.35); }
    const sparks = (pts, start, colr) => { if (t < start) return; for (let q = 0; q < 6; q++) { const t0 = start + q * 0.8; const u = ((t - t0) % 2.4) / 2.0; if (t < t0 || u > 1) continue; comet(pts, u, colr, 0.9, 18, 0.06); } };
    sparks(railF, T.factory + 1.4, GREEN); sparks([...railS, [rx, qy], [qx - qr - 14, qy]], T.studio + 1.0, SILVER);
    // a pulse in the cluster when the factory's line first reaches it
    const reach = Math.exp(-Math.pow((t - T.factory - 1.45) / 0.3, 2));
    // the helper: a small pale green light beside the lead, started for one job, then gone
    const hA = win(t, T.helper[0], T.helper[1], 0.3), hp = L.helper;
    if (hA > 0) { const lead = agentAt(LEAD); const hx = lerp(lead[0], hp[0], s5((t - T.helper[0]) / 0.4)), hy = lerp(lead[1], hp[1], s5((t - T.helper[0]) / 0.4));
      put(hx, hy, GREEN, 22, 1.0, hA); put(hx, hy, GREEN, 70, 0.8, hA * 0.25); comet([lead, [hx, hy]], 0.5 + 0.5 * Math.sin(t * 6), GREEN, hA * 0.5, 10, 0.3); }
    // the agents
    for (const id of AGENTS) { const i = AGENTS.indexOf(id), p = agentAt(id), appear = sstep((t - T.born - 0.1 - i * 0.18) / 0.6), tn = NAMED[id];
      const flash = tn ? Math.exp(-Math.pow((t - tn - 0.5) / 0.35, 2)) : 0, lit = tn ? sstep((t - tn) / 0.4) : 0, small = lerp(1, 0.62, gather);
      const ac = SILVER.map((v, j) => lerp(v, WARM[j], lit * cellA)), ab = (0.8 + 0.3 * lit * cellA + 0.7 * flash + reach * 0.5) * appear;
      put(p[0], p[1], ac, (34 + 14 * flash) * small, 1.1, ab); put(p[0], p[1], ac, (110 + 50 * flash) * small, 0.8, ab * 0.3); }
    // the owner: the brightest, warmest light, breathing slowly
    const ownB = sstep(t / 1.0) * (1.0 + 0.08 * Math.sin(t * 1.9) + reach * 0.5);
    put(ownerAt[0], ownerAt[1], AMBER, lerp(64, 44, gather), 1.4, ownB * 1.2);
    put(ownerAt[0], ownerAt[1], AMBER, lerp(260, 150, gather), 0.9, ownB * 0.42);
    aPos.needsUpdate = aCol.needsUpdate = aSiz.needsUpdate = aHal.needsUpdate = true;
    pGeo.setDrawRange(0, n);

    // ---- words
    const place = (m, x, y, a, align) => { m.visible = a > 0.002; if (!m.visible) return; m.material.opacity = a;
      const ww = m.userData.w * k, hh = m.userData.h * k; m.scale.set(ww, hh, 1);
      const dx = align === 'c' ? 0 : align === 'l' ? ww / 2 - m.userData.pad * k : -(ww / 2 - m.userData.pad * k);
      m.position.set(x * k + dx, -y * k, 1); };
    const rise = (t0) => 10 * (1 - s5((t - t0) / 0.7));
    place(TX.title, L.title[0], L.title[1] + rise(T.title), win(t, T.title, 10.3, 0.5), L.title[2]);
    place(TX.sub, L.sub[0], L.sub[1] + rise(T.sub), win(t, T.sub, 10.3, 0.5), L.sub[2]);
    for (const id of AGENTS) { const [x, y, side] = L.agents[id], i = AGENTS.indexOf(id), tn = NAMED[id];
      const a0 = sstep((t - T.labels - i * 0.12) / 0.6), lit = tn ? sstep((t - tn + 0.1) / 0.3) : 0;
      const a = a0 * (tn ? 0.85 + 0.15 * lit : 0.85) * labA;
      place(TX.name[id], x, y - 80 + rise(T.labels + i * 0.12), a, side);
      place(TX.lane[id], x, y - 42 + rise(T.labels + i * 0.12), a, side); }
    place(TX.helper, hp[2], hp[1] - 2, hA, hp[3]);
    // repositories: words and chips come with their block
    for (const kk of ['port', 'land']) for (const r of ['factory', 'studio', 'cell']) { const B = REP[kk][r], show = kk === key;
      B.lines.forEach((ln, li) => { const a = show ? sstep((t - T[r] - 0.15 - li * 0.08) / 0.5) : 0;
        if (ln.m) { if (!show) ln.m.visible = false; else place(ln.m, B.x0 + PADX, ln.y + rise(T[r] + 0.15), a, 'l'); }
        let x = B.x1 - PADX; for (let ci = ln.chips.length - 1; ci >= 0; ci--) { const m = ln.chips[ci]; x -= m.userData.w;
          if (!show) { m.visible = false; continue; }
          const ca = sstep((t - T[r] - 0.6 - (li + ci) * 0.18) / 0.45); place(m, x + m.userData.pad, ln.y + 8 * (1 - ca), ca, 'l'); x -= CHIP_GAP; } }); }

    ortho.left = 0; ortho.right = w; ortho.top = 0; ortho.bottom = -h; ortho.updateProjectionMatrix();
    renderer.render(scene, ortho);
  }
  function dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
