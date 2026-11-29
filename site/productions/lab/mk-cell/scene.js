// "How one film was made", scene 2: the cell and its three repositories. First the cell: one amber light (the owner)
// stands on a spine at the centre, and the seven agents of the cell are lights that work along their own lanes, which
// meet the spine. Fine threads of light (messages) run between them. As the voice names a lane, the amber light moves
// along the spine to that lane and the lane lights: one person thinking across many lanes. Then the cell gathers into
// a small cluster of lights, and three blocks of light appear: the factory, which draws the cell's own block around the
// cluster; the studio, which sends scenes, the voice and frames into it; and the cell, which keeps the brief, the board
// and every version. Names, lanes and repositories are read from ../mk-data/data.js (real data, 29 Nov 2026).
// Everything is laid out in pixels under an orthographic camera, one layout per orientation.
// A lab scene component (see ../harness.js for the contract). render(t) is a pure function of t. Apache-2.0. By c.productions.
import { DATA } from '../mk-data/data.js';

export const meta = {
  id: 'mk-cell',
  title: 'How one film was made: the cell',
  beat: 'One amber light thinks across the lanes of seven agents; then the cell gathers into its own repository, made by the factory and fed by the studio.',
  seconds: 20,
  sources: [
    { title: "The cell's repository", url: 'https://github.com/SovereignWebsite/AgileCell__Video__SSC-Folk-Heritage' },
    { title: "The studio's repository", url: 'https://github.com/SovereignWebsite/Site__Agent__Studio' },
  ],
};

const FONT = '"SSC Inter", Inter, system-ui, sans-serif';
const PAPER = '#f3ead8', SECOND = '#c3c9d6', GREEN_T = '#b9d9a8', AMBER_T = '#f2b45a', SILVER_T = '#c9d3d9';
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const AMBER = hex('#f2b45a'), SILVER = hex('#c9d3d9'), GREEN = hex('#b9d9a8'), WARM = hex('#f3ead8');
const LINE_PX = 36, TITLE_PX = 58;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const s5 = (x) => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k;
const win = (t, a, b, f = 0.5) => clamp(Math.min((t - a) / f, (b - t) / f));
function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// The lane of each agent in two to four words, shortened from its lane in DATA.agents.
const LANE = {
  'c.maestro': 'the big picture', 'conductor.c': 'who works where', 'factory.c': 'repos, websites', 'design.c': 'palette and type',
  'journalist@newsroom': 'the words', 'c.productions': 'studio player', 'c.productions-ssc': 'runs the sprint',
};
// When the voice names a lane (seconds).
const NAMED = { 'c.maestro': 6.0, 'design.c': 7.0, 'journalist@newsroom': 8.0, 'c.productions-ssc': 9.0 };
const AGENTS = DATA.agents.map((a) => a.id);
const REPO = Object.fromEntries(DATA.repos.map((r) => [r.id.split('__')[0] === 'AgileCell' ? 'cell' : r.id.startsWith('Site') ? 'studio' : 'factory', r]));
// What each repository is, in its block; the first words come from DATA.repos[].role.
const ROLE = { factory: 'the factory', studio: 'the studio', cell: 'the cell' };
const DETAIL = { factory: ['makes cells,', 'repos, websites'], studio: ['player, scene lab,', 'voice, render'] };
// What flows: the factory seeded the cell's repository with 33 files and made its website (timeline_cell, 16:31);
// the studio's scenes, voice and review frames go into the cell for each version. The cell keeps its own files.
const FLOW = { factory: ['33 files', 'website'], studio: ['scenes', 'voice MP3', 'frames'] };
const KEEPS = ['brief.md', 'backlog.json', 'board.json', ...DATA.versions.map((v) => v.v)];
const T = { title: 0.5, sub: 2.5, born: 1.2, labels: 3.9, seg2: 10.0, factory: 11.5, studio: 14.0, cell: 17.0 };

// Layouts, in design pixels. Portrait: words below the top 8%, everything key above 860 (the band from 68% to 80% stays
// dark and the bottom 26% clear). Landscape: words below the top 8%, the bottom 20% clear.
const LAY = {
  port: {
    W: 720, H: 1280, title: [360, 136, 'c'], sub: [360, 194, 'c'], CX: 360, rest: 570, spine: [330, 810],
    rows: { 'c.maestro': [330, 'c'], 'design.c': [450, 'l'], 'conductor.c': [450, 'r'], 'factory.c': [570, 'l'], 'c.productions': [570, 'r'], 'journalist@newsroom': [690, 'l'], 'c.productions-ssc': [810, 'r'] },
    lane: { l: [40, 360], r: [360, 680], c: [214, 506] }, work: { l: [64, 250], r: [470, 656], c: [236, 484] }, lab: { l: 40, r: 680 },
    blocks: { factory: [14, 120, 362], studio: [370, 120, 706], cell: [14, 552, 706, 846] },
    names: { factory: ['SovereignWebsite', '__IaC'], studio: ['Site__Agent__', 'Studio'], cell: ['AgileCell__Video__', 'SSC-Folk-Heritage'] },
    cluster: [586, 628, 50], flowDir: 'v',
  },
  land: {
    W: 1280, H: 720, title: [70, 94, 'l'], sub: [70, 148, 'l'], CX: 760, rest: 405, spine: [205, 505],
    rows: { 'c.maestro': [205, 'c'], 'design.c': [305, 'l'], 'conductor.c': [305, 'r'], 'factory.c': [405, 'l'], 'c.productions': [405, 'r'], 'journalist@newsroom': [505, 'r'], 'c.productions-ssc': [505, 'l'] },
    lane: { l: [290, 760], r: [760, 1230], c: [620, 900] }, work: { l: [310, 580], r: [940, 1210], c: [640, 880] }, lab: { l: 290, r: 1230 },
    blocks: { factory: [60, 96, 520], studio: [60, 330, 520], cell: [740, 92, 1240, 556] },
    names: { factory: ['SovereignWebsite__IaC'], studio: ['Site__Agent__Studio'], cell: ['AgileCell__Video__', 'SSC-Folk-Heritage'] },
    cluster: [990, 505, 44], flowDir: 'h',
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

  // ---- the field: night sky, lanes and lines of light (segments) and blocks of light (rounded boxes), in one shader
  const fU = {
    uRes: { value: new THREE.Vector2(720, 1280) }, uK: { value: 1 }, uPort: { value: 1 },
    uSeg: { value: Array.from({ length: MAXS }, () => new THREE.Vector4()) }, uSegC: { value: Array.from({ length: MAXS }, () => new THREE.Vector4()) },
    uSegW: { value: Array.from({ length: MAXS }, () => new THREE.Vector2(1, 10)) },
    uBox: { value: Array.from({ length: 3 }, () => new THREE.Vector4()) }, uBoxC: { value: Array.from({ length: 3 }, () => new THREE.Vector4()) },
    uBoxM: { value: Array.from({ length: 3 }, () => new THREE.Vector4()) }, uBoxF: { value: [0, 0, 0] },
  };
  const field = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ uniforms: fU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; uniform vec2 uRes; uniform float uK, uPort;
      uniform vec4 uSeg[${MAXS}], uSegC[${MAXS}]; uniform vec2 uSegW[${MAXS}]; uniform vec4 uBox[3], uBoxC[3], uBoxM[3]; uniform float uBoxF[3];
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float sdBox(vec2 p, vec2 c, vec2 b, float r){ vec2 q = abs(p - c) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
      void main(){
        vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y), p = px / uK, uv = px / uRes;
        vec3 c = mix(vec3(0.047, 0.051, 0.125), vec3(0.090, 0.098, 0.215), smoothstep(0.0, 1.0, uv.y));
        // the dark band and bottom in portrait: no light below 67% of the height
        float lit = uPort > 0.5 ? smoothstep(0.675, 0.64, uv.y) : smoothstep(0.86, 0.78, uv.y);
        vec2 g = floor(px / 9.0); float s = step(0.994, h(g)); vec2 f = fract(px / 9.0) - 0.5;
        vec3 L = vec3(0.70, 0.74, 0.86) * s * smoothstep(0.22, 0.0, length(f)) * (0.15 + 0.35 * h(g + 3.1));
        for (int i = 0; i < ${MAXS}; i++){ vec4 S = uSegC[i]; if (S.w <= 0.0) continue;
          vec2 a = uSeg[i].xy, b = uSeg[i].zw, ab = b - a; float k = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-4), 0.0, 1.0);
          float d = length(p - a - ab * k); vec2 w = uSegW[i];
          L += S.rgb * S.w * (exp(-d * d / (w.x * w.x)) * 0.9 + exp(-d / w.y) * 0.22); }
        for (int i = 0; i < 3; i++){ vec4 B = uBoxC[i]; vec4 M = uBoxM[i]; if (B.w <= 0.0 && M.w <= 0.0) continue; vec4 R = uBox[i];
          vec2 cc = (R.xy + R.zw) * 0.5, hb = (R.zw - R.xy) * 0.5; float d = sdBox(p, cc, hb, 22.0);
          float rv = M.z < 0.0 ? 1.0 : smoothstep(M.z, M.z - 60.0, distance(p, M.xy));
          float edge = exp(-d * d / 2.2) * 0.85 + exp(-abs(d) / 14.0) * 0.20;
          float fill = (1.0 - smoothstep(-2.0, 1.0, d)) * 0.075 * uBoxF[i];
          L += B.rgb * ((M.w + B.w * rv) * edge + B.w * rv * fill); }
        c += L * lit;
        c += (h(gl_FragCoord.xy) - 0.5) * 2.0 / 255.0;
        gl_FragColor = vec4(c, 1.0); }` })));
  field.frustumCulled = false; field.renderOrder = 0; scene.add(field);

  // ---- every light is one point: owner, agents, message comets, file chips' sparks
  const NPTS = 512;
  const pos = new Float32Array(NPTS * 3), col = new Float32Array(NPTS * 3), siz = new Float32Array(NPTS), hal = new Float32Array(NPTS);
  const pGeo = keep(new THREE.BufferGeometry());
  const aPos = new THREE.BufferAttribute(pos, 3), aCol = new THREE.BufferAttribute(col, 3), aSiz = new THREE.BufferAttribute(siz, 1), aHal = new THREE.BufferAttribute(hal, 1);
  [aPos, aCol, aSiz, aHal].forEach((a) => a.setUsage(THREE.DynamicDrawUsage));
  pGeo.setAttribute('position', aPos); pGeo.setAttribute('color', aCol); pGeo.setAttribute('size', aSiz); pGeo.setAttribute('halo', aHal);
  const pU = { uH: { value: 1280 }, uPort: { value: 1 } };
  const points = new THREE.Points(pGeo, keep(new THREE.ShaderMaterial({ uniforms: pU, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec3 color; attribute float size, halo; varying vec3 vC; varying float vH, vCore;
      void main(){ gl_PointSize = clamp(size, 0.0, 256.0); vC = color; vH = halo; vCore = clamp(3.0 / max(size, 1.0), 0.06, 0.5); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `precision highp float; varying vec3 vC; varying float vH, vCore; uniform float uH, uPort;
      void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard;
        float y = 1.0 - gl_FragCoord.y / uH, lit = uPort > 0.5 ? smoothstep(0.675, 0.64, y) : smoothstep(0.86, 0.78, y);
        float core = smoothstep(vCore * 1.6 + 0.06, vCore * 0.6, d), halo = exp(-d * d * 5.0) * vH * (1.0 - d * d);
        vec3 c = (vC * (core * 1.4 + halo) + vec3(1.0) * core * 0.35 * length(vC)) * lit;
        gl_FragColor = vec4(c, 1.0); }` })));
  points.frustumCulled = false; points.renderOrder = 3; scene.add(points);

  // ---- words, drawn on canvas at twice the size
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
    const t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const c0 = document.createElement('canvas').getContext('2d');
  const measure = (s, wt, px) => { c0.font = `${wt} ${px}px ${FONT}`; return c0.measureText(s).width; };
  // runs: [[text, weight, colour]]; back: a soft dark pad behind; pill: a rounded chip outlined in that colour
  const words = (runs, px, { back = false, pill = null } = {}) => {
    const S = 2, fs = runs.map(([, w]) => `${w} ${px * S}px ${FONT}`);
    const ws = runs.map(([s], i) => { c0.font = fs[i]; return c0.measureText(s).width; });
    const padX = (pill ? px * 0.5 : px * 0.6) * S, cw = Math.ceil(ws.reduce((a, b) => a + b, 0) + padX * 2), ch = Math.ceil(px * S * (pill ? 1.55 : 1.9));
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
    lane: Object.fromEntries(AGENTS.map((id) => [id, words([[LANE[id] || '', 400, SECOND]], LINE_PX, { back: true })])),
  };
  // the three repositories: per layout, a block of lines (name lines, role, detail wrapped to the block's width)
  const wrap = (s, wt, px, maxW) => { const out = []; let line = ''; for (const wd of s.split(' ')) { const tryL = line ? `${line} ${wd}` : wd; if (line && measure(tryL, wt, px) > maxW) { out.push(line); line = wd; } else line = tryL; } if (line) out.push(line); return out; };
  const PADX = 16;
  const repoText = {};
  for (const key of ['port', 'land']) {
    const L = LAY[key]; repoText[key] = {};
    for (const r of ['factory', 'studio', 'cell']) {
      const B = L.blocks[r], inner = B[2] - B[0] - PADX * 2, lines = [];
      for (const n of L.names[r]) lines.push({ m: words([[n, 600, PAPER]], LINE_PX), dy: 40 });
      lines.push({ m: words([[ROLE[r], 600, r === 'factory' ? GREEN_T : r === 'studio' ? SILVER_T : AMBER_T]], LINE_PX), dy: 46 });
      if (DETAIL[r]) for (const d of DETAIL[r].flatMap((x) => wrap(x, 400, LINE_PX, inner))) lines.push({ m: words([[d, 400, SECOND]], LINE_PX), dy: 40 });
      repoText[key][r] = lines;
    }
  }
  const chip = (s, colr) => words([[s, 600, PAPER]], LINE_PX, { pill: colr });
  const CHIPS = { factory: FLOW.factory.map((s) => chip(s, GREEN_T)), studio: FLOW.studio.map((s) => chip(s, SILVER_T)) };
  const KEEP = KEEPS.map((s, i) => chip(s, i >= 3 ? GREEN_T : AMBER_T));

  // ---- fixed seeds: how each agent works along its lane, and the messages between the lights
  const work = AGENTS.map(() => ({ ph: rnd() * 6.28, sp: 0.35 + rnd() * 0.35, ph2: rnd() * 6.28 }));
  const MSG = [];
  for (let k = 0; k < 26; k++) { const t0 = 2.6 + k * 0.28 + rnd() * 0.2; const a = Math.floor(rnd() * AGENTS.length); let b = Math.floor(rnd() * AGENTS.length); if (b === a) b = (a + 3) % AGENTS.length;
    const kind = rnd(); MSG.push({ t0, dur: 0.85 + rnd() * 0.4, a, b, kind: kind < 0.45 ? 'out' : kind < 0.75 ? 'in' : 'peer' }); }
  for (const id of Object.keys(NAMED)) MSG.push({ t0: NAMED[id] - 0.05, dur: 0.75, a: AGENTS.indexOf(id), b: -1, kind: 'out', big: true });
  const clusterPh = AGENTS.map((_, i) => (i / AGENTS.length) * Math.PI * 2 + rnd() * 0.25);
  const cMsg = Array.from({ length: 14 }, (_, k) => ({ t0: 11.2 + k * 0.62 + rnd() * 0.3, a: Math.floor(rnd() * AGENTS.length), out: rnd() < 0.5 }));

  // geometry helpers
  const laneOf = (L, id) => { const [y, side] = L.rows[id]; return { y, side, x0: L.lane[side][0], x1: L.lane[side][1], w0: L.work[side][0], w1: L.work[side][1] }; };
  const agentX = (L, id, t) => { const ln = laneOf(L, id), w = work[AGENTS.indexOf(id)]; const u = 0.5 + 0.38 * Math.sin(t * w.sp + w.ph) + 0.12 * Math.sin(t * w.sp * 2.3 + w.ph2); return lerp(ln.w0, ln.w1, u); };
  // the owner's place on the spine: rests at the centre, then goes to each lane as the voice names it
  const ownerY = (L, t) => { let y = L.rest; const stops = Object.keys(NAMED).map((id) => [NAMED[id], L.rows[id][0]]);
    let prev = L.rest; for (const [tn, ly] of stops) { y = lerp(y, ly, s5((t - (tn - 0.55)) / 0.55)); prev = ly; }
    return lerp(y, L.rest, s5((t - 9.35) / 0.5)); };
  const along = (pts, u) => { let total = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); total += l; }
    let d = clamp(u) * total; for (let i = 0; i < seg.length; i++) { if (d <= seg[i] || i === seg.length - 1) { const k = seg[i] > 0 ? clamp(d / seg[i]) : 0; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; } d -= seg[i]; } return pts[pts.length - 1]; };
  const blockY1 = (L, key, r) => { const B = L.blocks[r]; if (B[3]) return B[3]; const lines = repoText[key][r]; let h = 26; for (const ln of lines) h += ln.dy; return B[1] + h + 16; };

  function render(time, w, h) {
    if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false); renderer.setViewport(0, 0, w, h);
    const t = reduced ? 19.5 : clamp(time, 0, meta.seconds), port = h >= w, key = port ? 'port' : 'land', L = LAY[key], k = w / L.W;
    renderer.clear();
    fU.uRes.value.set(w, h); fU.uK.value = k; fU.uPort.value = port ? 1 : 0; pU.uH.value = h; pU.uPort.value = port ? 1 : 0;

    // segment weights: the cell (lanes) fades as the repositories come
    const cellA = 1 - sstep((t - T.seg2) / 0.9), labA = 1 - sstep((t - 9.75) / 0.5), gather = s5((t - T.seg2) / 1.3);
    const CX = L.CX, oy = ownerY(L, t);

    // ---- segments of light
    let ns = 0; const seg = (a, b, c, alpha, wc = 1.3, wh = 10) => { if (ns >= MAXS) return; fU.uSeg.value[ns].set(a[0], a[1], b[0], b[1]); fU.uSegC.value[ns].set(c[0], c[1], c[2], alpha); fU.uSegW.value[ns].set(wc, wh); ns++; };
    const born = sstep((t - T.born) / 1.2);
    // the spine the owner moves along (faint amber)
    seg([CX, L.spine[0]], [CX, L.spine[1]], AMBER, 0.22 * born * cellA, 1.2, 8);
    for (const id of AGENTS) { const ln = laneOf(L, id), i = AGENTS.indexOf(id);
      const appear = sstep((t - T.born - 0.25 - i * 0.18) / 0.8), tn = NAMED[id];
      const lit = tn ? sstep((t - tn + 0.15) / 0.35) * (0.55 + 0.45 * Math.exp(-Math.max(0, t - tn - 0.2) / 0.9)) : 0;
      const colr = SILVER.map((v, j) => lerp(v, WARM[j], lit));
      seg([ln.x0, ln.y], [ln.x1, ln.y], colr, (0.26 + 0.75 * lit) * appear * cellA, 1.3 + lit * 0.8, 9 + lit * 6); }
    // the blocks and the lines between them
    const bA = { factory: sstep((t - T.factory) / 0.7), studio: sstep((t - T.studio) / 0.7) };
    const bx = {}; for (const r of ['factory', 'studio', 'cell']) { const B = L.blocks[r]; bx[r] = [B[0], B[1], B[2], blockY1(L, key, r)]; }
    if (!port) { const fy1 = Math.max(bx.factory[3], 0); bx.factory[3] = fy1; }
    // flows: from the factory and the studio into the cell
    const flowPath = (r) => { const B = bx[r], C = bx.cell;
      if (L.flowDir === 'v') { const x = (B[0] + B[2]) / 2; return [[x, B[3]], [x, C[1]]]; }
      const y = (B[1] + B[3]) / 2; return [[B[2], y], [C[0], y]]; };
    const flowGrow = { factory: s5((t - T.factory - 0.5) / 0.7), studio: s5((t - T.studio - 0.5) / 0.6) };
    for (const r of ['factory', 'studio']) { const P = flowPath(r), g = flowGrow[r]; if (g <= 0) continue; const end = along(P, g);
      seg(P[0], end, r === 'factory' ? GREEN : SILVER, 0.75, 1.4, 10); }
    for (let i = ns; i < MAXS; i++) fU.uSegC.value[i].set(0, 0, 0, 0);
    // blocks: the factory and studio fade up; the cell's block is drawn outward from where the factory's line arrives
    const boxes = ['factory', 'studio', 'cell'], ghost = sstep((t - 10.4) / 0.8);
    const cellArrive = flowPath('factory')[1], cellR = s5((t - T.factory - 1.1) / 1.4) * 1400;
    boxes.forEach((r, i) => { const B = bx[r]; fU.uBox.value[i].set(B[0], B[1], B[2], B[3]);
      const colr = r === 'factory' ? GREEN : r === 'studio' ? SILVER : AMBER;
      const a = r === 'cell' ? (cellR > 0 ? 0.7 + 0.35 * sstep((t - T.cell) / 0.6) : 0) : bA[r] * 0.8;
      fU.uBoxC.value[i].set(colr[0], colr[1], colr[2], a);
      fU.uBoxM.value[i].set(cellArrive[0], cellArrive[1], r === 'cell' ? cellR : -1, 0.16 * ghost * (1 - (r === 'cell' ? 0 : bA[r])));
      fU.uBoxF.value[i] = r === 'cell' ? sstep((cellR - 700) / 600) : 1; });

    // ---- lights
    let n = 0; const put = (x, y, c, s, hl, b = 1) => { if (n >= NPTS) return; pos[n * 3] = x * k; pos[n * 3 + 1] = -y * k; pos[n * 3 + 2] = 0; col[n * 3] = c[0] * b; col[n * 3 + 1] = c[1] * b; col[n * 3 + 2] = c[2] * b; siz[n] = s * k; hal[n] = hl; n++; };
    // where each light is: on its lane in the cell, then gathered into the cluster inside the cell's block
    const [qx, qy, qr] = L.cluster;
    const ownerAt = [lerp(CX, qx, gather), lerp(oy, qy, gather)];
    const agentAt = (id, tt = t) => { const i = AGENTS.indexOf(id), ln = laneOf(L, id);
      const appear = s5((tt - T.born - 0.25 - i * 0.18) / 0.8);
      const lx = lerp(CX, agentX(L, id, tt), appear), ly = lerp(L.rest, ln.y, appear);
      const a = clusterPh[i] + tt * 0.25, cx = qx + Math.cos(a) * qr, cy = qy + Math.sin(a) * qr * 0.8;
      return [lerp(lx, cx, gather), lerp(ly, cy, gather)]; };
    // messages: comets along the spine and lanes (in the cell), then short threads inside the cluster
    const comet = (pathPts, u, colr, bright, len = 28, spread = 0.12) => { for (let j = 0; j < len; j++) { const uu = u - (j / len) * spread; if (uu < 0 || uu > 1) continue; const p = along(pathPts, uu), f = 1 - j / len; put(p[0], p[1], colr, (6 + 10 * f * f), 0.9, bright * 0.7 * Math.pow(f, 1.2)); } };
    if (cellA > 0.01) for (const m of MSG) { const u = (t - m.t0) / m.dur; if (u < 0 || u > 1.15) continue;
      const A = AGENTS[m.a], pa = agentAt(A), la = laneOf(L, A), own = [CX, oy];
      let pts, colr;
      if (m.kind === 'peer') { const Bid = AGENTS[m.b], pb = agentAt(Bid), lb = laneOf(L, Bid); pts = [pa, [CX, la.y], [CX, lb.y], pb]; colr = SILVER; }
      else if (m.kind === 'out' || m.big) { pts = [own, [CX, la.y], pa]; colr = AMBER; }
      else { pts = [pa, [CX, la.y], own]; colr = SILVER; }
      const fade = 1 - clamp((u - 1) / 0.15);
      comet(pts, s5(u) * 1.12, colr, (m.big ? 1.3 : 0.8) * fade * cellA, m.big ? 36 : 26, m.big ? 0.2 : 0.13); }
    // threads inside the cluster once gathered
    if (gather > 0.5) for (const m of cMsg) { const u = (t - m.t0) / 0.7; if (u < 0 || u > 1.1) continue; const pa = agentAt(AGENTS[m.a]);
      const pts = m.out ? [ownerAt, pa] : [pa, ownerAt]; comet(pts, s5(u) * 1.1, m.out ? AMBER : SILVER, 0.5 * (1 - clamp((u - 1) / 0.1)), 16, 0.35); }
    // the agents
    for (const id of AGENTS) { const i = AGENTS.indexOf(id), p = agentAt(id), appear = sstep((t - T.born - 0.1 - i * 0.18) / 0.6), tn = NAMED[id];
      const flash = tn ? Math.exp(-Math.pow((t - tn - 0.55) / 0.35, 2)) : 0, lit = tn ? sstep((t - tn) / 0.4) : 0;
      const small = lerp(1, 0.62, gather);
      const ac = SILVER.map((v, j) => lerp(v, WARM[j], lit * cellA)), ab = (0.8 + 0.3 * lit * cellA + 0.7 * flash) * appear;
      put(p[0], p[1], ac, (34 + 14 * flash) * small, 1.1, ab); put(p[0], p[1], ac, (110 + 50 * flash) * small, 0.8, ab * 0.3); }
    // the owner: the brightest, warmest light, breathing slowly
    const ownB = sstep(t / 1.0) * (1.0 + 0.08 * Math.sin(t * 1.9));
    put(ownerAt[0], ownerAt[1], AMBER, lerp(64, 44, gather), 1.4, ownB * 1.2);
    put(ownerAt[0], ownerAt[1], AMBER, lerp(260, 160, gather), 0.9, ownB * 0.42);
    aPos.needsUpdate = aCol.needsUpdate = aSiz.needsUpdate = aHal.needsUpdate = true;
    pGeo.setDrawRange(0, n);

    // ---- words
    const place = (m, x, y, a, align) => { m.visible = a > 0.002; if (!m.visible) return; m.material.opacity = a;
      const ww = m.userData.w * k, hh = m.userData.h * k; m.scale.set(ww, hh, 1);
      const dx = align === 'c' ? 0 : align === 'l' ? ww / 2 - m.userData.pad * k : -(ww / 2 - m.userData.pad * k);
      m.position.set(x * k + dx, -y * k, 1); };
    const rise = (t0) => 10 * (1 - s5((t - t0) / 0.7));
    place(TX.title, L.title[0], L.title[1] + rise(T.title), win(t, T.title, 9.9, 0.5), L.title[2]);
    place(TX.sub, L.sub[0], L.sub[1] + rise(T.sub), win(t, T.sub, 9.9, 0.5), L.sub[2]);
    for (const id of AGENTS) { const ln = laneOf(L, id), i = AGENTS.indexOf(id), tn = NAMED[id];
      const a0 = sstep((t - T.labels - i * 0.12) / 0.6), lit = tn ? sstep((t - tn + 0.1) / 0.3) : 0;
      const a = a0 * (tn ? 0.72 + 0.28 * lit : 0.62) * labA;
      const al = ln.side === 'c' ? 'c' : ln.side, x = ln.side === 'c' ? CX : ln.side === 'l' ? L.lab.l : L.lab.r;
      place(TX.name[id], x, ln.y - 80 + rise(T.labels + i * 0.12), a, al);
      place(TX.lane[id], x, ln.y - 42 + rise(T.labels + i * 0.12), a * (tn ? 0.8 + 0.2 * lit : 0.85), al); }
    // repository blocks' words
    for (const kk of ['port', 'land']) for (const r of ['factory', 'studio', 'cell']) {
      const lines = repoText[kk][r], B = bx[r], show = kk === key;
      const tr = r === 'cell' ? T.cell : T[r], a = show ? sstep((t - tr - 0.2) / 0.6) : 0;
      let y = B[1] + 26; for (const ln of lines) { y += ln.dy; if (!show) { ln.m.visible = false; continue; } place(ln.m, B[0] + PADX, y - 18 + rise(tr + 0.2), a, 'l'); } }
    // file chips moving along the flows, again and again while the scene runs
    for (const r of ['factory', 'studio']) { const P = flowPath(r), list = CHIPS[r], t0 = T[r] + 1.0, per = 1.55, travel = 1.4;
      list.forEach((m, i) => { const first = t0 + i * per; let a = 0, x = 0, y = 0;
        if (t >= first) { const loopT = (t - first) % (per * list.length), u = loopT / travel; if (u <= 1) { const half = L.flowDir === 'v' ? m.userData.h / 2 + 4 : m.userData.w / 2 + 4, dir = L.flowDir === 'v' ? [0, 1] : [1, 0];
          const Q = [[P[0][0] + dir[0] * half, P[0][1] + dir[1] * half], [P[1][0] - dir[0] * half, P[1][1] - dir[1] * half]];
          const pnt = along(Q, s5(u)); x = pnt[0]; y = pnt[1]; a = win(u, 0, 1, 0.2); } }
        if (r === 'factory' && t > T.studio + 2.2) a *= 1 - sstep((t - T.studio - 2.2) / 0.5);
        place(m, x, y, a, 'c'); }); }
    // what the cell keeps: chips that settle into its block, two rows, wrapped to its width
    { const C = bx.cell, lines = repoText[key].cell; let y = C[1] + 26; for (const ln of lines) y += ln.dy; y += 50;
      let x = C[0] + PADX, row = 0;
      KEEP.forEach((m, i) => { const wd = m.userData.w; if (x + wd > C[2] - PADX) { x = C[0] + PADX; y += 58; row++; }
        const a = sstep((t - T.cell - 0.6 - i * 0.22) / 0.45); place(m, x, y + 8 * (1 - a), a, 'l'); x += wd + 10; }); }

    ortho.left = 0; ortho.right = w; ortho.top = 0; ortho.bottom = -h; ortho.updateProjectionMatrix();
    renderer.render(scene, ortho);
  }
  function dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
