// Overnight, mock-up 3 of the PrompTugal.news newsreel (setting C, the teletext room): a personal overnight brief, 20 s. v0.2.
// [0,0.5] the cover, held still: "Overnight: 140 commits," / "8 decisions wait for you" over the night as nine
// hour-columns, one block per commit (05:00 an empty column), and a large amber 8 built of blocks.
// [0.5,0.82] the house amber wipe into the teletext room. [0.82,3] P800, the index: the three counts as block numerals
// side by side (8 amber, 140 teal, 2 teal), each over its page number and one word, and the hour chart below.
// [3,9] P801 "Waiting on you (since yesterday)", two subpages of four open asks, each stamped "asked" with its time;
// each ask's wait runs as a bar to the feed's update, across the night band; a highlight follows the row being read and
// joins it to the mosaic presenter (the library's id 'teletext', never named on screen), who presents it; each row
// lights one eighth of the amber 8. [9,15] P802 "The night in commits": a cursor walks the night and each hour's column
// builds, one block per commit, while the 140 fills; then the same 140 by agent. [15,19] P803 "Decided overnight": the
// two decisions, each a bold line and a plain line, and one amber tick at 01:30 on a clean 22 to 06 axis. [19,20] hold.
// Every page change is the house wipe; the layer (bug, AI label, clock, ticker) never leaves the screen, and the ticker
// carries the page index, not news. Every figure comes from ./data.js (public files only).
// Uses the shared layer from ../newsreel-desk/scene.js and the PrompTugal.news presenters library 0.1.0
// (../newsreel-desk/presenters-0.1.0, Apache-2.0). A lab scene component (see ../harness.js). render(t) is a pure
// function of t. Apache-2.0.

import { Stage, Director, loadData } from '../newsreel-desk/presenters-0.1.0/presenters.js';
import { LAYER, loadInter, makeLayer } from '../newsreel-desk/scene.js';
import { DATA } from './data.js';

const C = DATA.commits, F = DATA.decisions_feed;
export const meta = {
  id: 'newsreel-overnight',
  title: 'PrompTugal.news, the teletext room: the overnight brief',
  beat: 'While Dinis slept, 140 commits landed; 8 asks from yesterday still wait for him and 2 things were decided at 01:30: a teletext page, read from public files, shows each one with its source.',
  seconds: 20,
  sources: [
    { title: 'Git history of Site__Agent__Studio, branch dev (public), author times, read 29 Nov 2026 13:20 UTC', url: C.repo_url },
    { title: "The maestros' decisions feed (maestro.c, public), updated 29 Nov 2026 12:05 UTC", url: F.source },
    { title: 'PrompTugal.news presenters library 0.1.0', url: 'https://bulletins.promptugal.news/lib/presenters/' },
  ],
};

const { NAVY, NAVY2, INK, AMBER, TEAL, SOFT, FONT } = LAYER;
const MONO = '"DejaVu Sans Mono", Menlo, Consolas, "Liberation Mono", monospace';
const DIM = '#1c3550', UNLIT_A = 'rgba(255,200,87,0.13)', UNLIT_T = 'rgba(95,208,197,0.13)', SCREEN_BG = [8, 17, 28];

// ---------- the words: the journalist's lines, each from its item in data.js ----------
const SHORT = {
  '2026-11-28-skills': 'A skills folder in every agent: one standard package',
  '2026-11-28-go-to-market': 'Go to market with vertical Agile Cells',
  '2026-11-28-auto-ontology': 'NVIDIA Auto Ontology: find a use, and a site showing how',
  '2026-11-28-try-service': "Cloudflare 'try' service for images; you set up the account",
  '2026-11-28-sg-send-cell': 'An Agile Cell owns SG/Send, from product to sales',
  '2026-11-28-notebooks': 'NotebookLM slides repo: first, map what is there',
  '2026-11-28-command-centre': 'SGit app: decisions synced through vaults',
  '2026-11-28-talk-to-music': "Spotify agent; 'talk to your music' mini cell",
};
// P803: each decision as one bold line and one plain line (the journalist's words, split where the sentence turns)
const SHORT_DONE = {
  '2026-11-29-film-approval-rule': ['A film is approved when you send the exact version through SG/Send;', 'then the posting agent posts through Buffer. Signing it with your key comes later.'],
  '2026-11-29-agile-cells-word': ["Films and pages say 'Agile Cells'", "(not 'agentic cells')."],
};
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dt = (iso) => { const [, mo, d, hh, mi] = iso.match(/^\d{4}-(\d\d)-(\d\d)T(\d\d):(\d\d)/); return { day: `${+d} ${MON[+mo - 1]}`, time: `${hh}:${mi}` }; };
// minutes since the start of the month, read from the ISO text (no Date anywhere)
const mins = (iso) => { const m = iso.match(/-(\d\d)T(\d\d):(\d\d)/); return +m[1] * 1440 + +m[2] * 60 + +m[3]; };
const WAIT = F.waiting_on_dinis.map((d) => ({ ...dt(d.decided_at), m: mins(d.decided_at), line: SHORT[d.id] || d.decision }));
// P801's time axis: from noon on 28 Nov (just before the first ask) to the feed's update, the night shaded
const AX_A = mins('2026-11-28T12:00Z'), AX_B = mins(F.feed_updated), NIGHT_A = mins(DATA.window.from), NIGHT_B = mins(DATA.window.to);
const DONE = F.decided_overnight.map((d) => ({ ...dt(d.decided_at), m: mins(d.decided_at), lines: SHORT_DONE[d.id] || [d.decision, ''] }));
const HOURS = ['22', '23', '00', '01', '02', '03', '04', '05', '06'].map((h) => ({ h, n: C.by_hour_utc[h] || 0 }));
const AGENTS = Object.entries(C.by_agent).map(([name, n]) => ({ name: name === 'Claude' ? 'unnamed agent' : name, n }));
const NMAX = Math.max(...HOURS.map((x) => x.n));
const TOTAL = C.total, NWAIT = WAIT.length, NDONE = DONE.length;
const FEED_UPD = dt(F.feed_updated), WIN0 = dt(DATA.window.from), WIN1 = dt(DATA.window.to);

const COVER = ['Overnight: 140 commits,', '8 decisions wait for you'];   // the journalist's cover; figures from C.total and the items
const PAGES = [
  { n: 'P800', title: ['Overnight'], foot: 'sources: decisions feed, maestro.c · git history, Site__Agent__Studio dev' },
  { n: 'P801', title: ['Waiting on you', '(since yesterday)'], foot: `decisions feed, maestro.c, updated ${FEED_UPD.day} ${FEED_UPD.time} UTC` },
  { n: 'P802', title: ['The night in commits'], foot: 'git history, Site__Agent__Studio dev, read 29 Nov 13:20 UTC' },
  { n: 'P803', title: ['Decided overnight'], foot: `decisions feed, maestro.c, updated ${FEED_UPD.day} ${FEED_UPD.time} UTC` },
];
const TICK = [['P801', 'Waiting on you'], ['P802', 'The night in commits'], ['P803', 'Decided overnight']];
const COVER_SRC = `git history, read 29 Nov 13:20 UTC · decisions feed, updated ${FEED_UPD.day} ${FEED_UPD.time} UTC`;

// ---------- timings, seconds ----------
const T_COVER = 0.5, SECONDS = 20, WD = 0.32;
const P_START = [0.5, 3.0, 9.0, 15.0];            // each page's wipe starts here; the page's own clock starts at the end of it
const SUB_SPLIT = 2.68;                             // P801's second subpage starts at 3.32 + 2.68 = 6.0 s
const ROW0 = 0.25, ROWGAP = 0.55, PER_SUB = 4;
const REDUCED_T = 8.6;                              // the one still: P801 2/2 complete, the 8 full

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const outCubic = (x) => 1 - Math.pow(1 - clamp(x), 3);
const prog = (t, a, b) => clamp((t - a) / (b - a));

// ---------- layout, in design pixels (1280 x 720 or 720 x 1280) ----------
const LAY = {
  land: { W: 1280, H: 720, m: 40, numY: 126, tabsR: 1000, tabsY: 168, titleY: 168, ruleY: 190, ruleR: 1000,
    count: { x: 1030, y: 122, w: 210, h: 130 }, win: { x: 1030, y: 300, w: 210, h: 262 }, body: { x: 40, y: 222, r: 1000 }, footY: 606 },
  port: { W: 720, H: 1280, m: 24, numY: 124, tabsR: 450, tabsY: 166, titleY: 216, ruleY: 272, ruleR: 450,
    count: { x: 24, y: 292, w: 426, h: 112 }, win: { x: 486, y: 126, w: 210, h: 262 }, body: { x: 24, y: 436, r: 696 }, footY: 1166 },
};

export async function create({ canvas, THREE, reduced }) {
  const [data] = await Promise.all([loadData(), loadInter()]);
  const base = data.characters.presenters.find((p) => p.id === 'teletext');
  const spec = { ...base, slot: [0, 0] };
  const stage = new Stage(canvas, [spec], { set: false, flat: true, background: NAVY, shadows: false });
  const renderer = stage.renderer;
  const disposables = [], keep = (x) => { disposables.push(x); return x; };

  // the mosaic presenter in our own colours: its eight pure colours are mapped, cell by cell, to navy, ink, amber and
  // teal (no coral: nothing failed). Its bezel is hidden; the page draws its own window.
  const ch = stage.byId[spec.id], tele = ch.tele, scr = tele.panel.children[0], tex = scr.material.map;
  if (tele.panel.children[1]) tele.panel.children[1].visible = false;
  const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const MAP = { 0: SCREEN_BG, 1: hex(AMBER), 2: hex(TEAL), 3: hex(AMBER), 4: hex(TEAL), 5: hex(AMBER), 6: hex(AMBER), 7: hex(INK) };
  MAP[4] = [47, 120, 140];     // the body: a deeper teal, so the hair (teal) and the jacket read apart
  MAP[1] = hex(NAVY);           // the mouth's inside
  const origRender = tele.render;
  tele.render = function (...a) {
    origRender.apply(this, a);
    const d = tex.image.data;
    for (let i = 0; i < d.length; i += 4) { const k = (d[i] > 127 ? 1 : 0) | (d[i + 1] > 127 ? 2 : 0) | (d[i + 2] > 127 ? 4 : 0), c = MAP[k]; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; }
    tex.needsUpdate = true;
  };
  const PW = tele.W * spec.looks.sextant, PH = tele.H * spec.looks.sextant;

  // the presenter's job: it presents the row being read (a highlight joins the row to its window), points along the
  // night as the cursor walks it, counts the agents, and gives a thumbs up to what was decided. It is never shown
  // half-drawn: its window first opens on P801, when it is already whole.
  const cues = [
    { t: 3.3, who: spec.id, do: 'present', dur: 2.6 },
    { t: 6.1, who: spec.id, do: 'present', dur: 2.7 },
    { t: 9.6, who: spec.id, do: 'point', dur: 2.2 },
    { t: 12.2, who: spec.id, do: 'count', dur: 2.4 },
    { t: 15.5, who: spec.id, do: 'present', dur: 2.2 },
    { t: 17.7, who: spec.id, do: 'thumbsUp', dur: 1.6 },
    { t: 19.3, who: spec.id, do: 'nod', amount: 0.8 },
  ];
  const director = new Director({ specs: [spec], moves: data.moves, chars: stage.byId, tracks: {},
    chor: { duration: SECONDS, auto: { idle: true, blink: true, fidget: false }, groups: { all: [spec.id] }, beats: [], camera: [], cues } });

  // ---------- two 2D canvases: the page (through a soft CRT pass) and the layer (crisp, on top) ----------
  const pageCv = document.createElement('canvas'), pg = pageCv.getContext('2d');
  const layCv = document.createElement('canvas'), ly = layCv.getContext('2d'), L = makeLayer(ly);
  const pageTex = keep(new THREE.CanvasTexture(pageCv)), layTex = keep(new THREE.CanvasTexture(layCv));
  for (const tx of [pageTex, layTex]) { tx.minFilter = THREE.LinearFilter; tx.magFilter = THREE.LinearFilter; tx.generateMipmaps = false; }
  const uRes = { value: new THREE.Vector2(1280, 720) };
  const pageMat = keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { uTex: { value: pageTex }, uRes },
    vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `uniform sampler2D uTex; uniform vec2 uRes; varying vec2 vU;
      void main(){
        vec4 c = texture2D(uTex, vU);
        vec3 g = vec3(0.0);
        for (int i = 0; i < 12; i++) { float a = float(i) * 0.5236; vec2 o = vec2(cos(a), sin(a)) / uRes; g += texture2D(uTex, vU + o * 5.0).rgb; g += texture2D(uTex, vU + o * 11.0).rgb; }
        g /= 24.0;
        c.rgb += max(g - vec3(0.42), vec3(0.0)) * 0.42;                       // a little glow off the bright blocks
        c.rgb *= 0.955 + 0.045 * step(0.5, fract(gl_FragCoord.y / 3.0));        // fine scan lines
        vec2 q = vU - 0.5; c.rgb *= 1.0 - 0.28 * dot(q, q);                     // a soft vignette
        gl_FragColor = c;
      }` }));
  const layMat = keep(new THREE.MeshBasicMaterial({ map: layTex, transparent: true, depthTest: false, depthWrite: false }));
  const quad = keep(new THREE.PlaneGeometry(2, 2));
  const pageScene = new THREE.Scene(); pageScene.add(new THREE.Mesh(quad, pageMat));
  const layScene = new THREE.Scene(); layScene.add(new THREE.Mesh(quad, layMat));
  const hudCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  // ---------- text and our own block mosaic (glyphs rasterised from Inter into cells, cached) ----------
  const txt = (s, x, y, size, weight, color, align = 'left', font = FONT, sp = 0) => { pg.font = `${weight} ${size}px ${font}`; pg.fillStyle = color; pg.textAlign = align; pg.letterSpacing = sp + 'px'; pg.fillText(s, x, y); pg.letterSpacing = '0px'; };
  const tw = (s, size, weight, font = FONT) => { pg.font = `${weight} ${size}px ${font}`; return pg.measureText(s).width; };
  const gcache = new Map();
  function glyph(str, rows) {
    const key = str + '|' + rows; if (gcache.has(key)) return gcache.get(key);
    const S = 8, fs = (rows * S) / 0.727, oc = document.createElement('canvas'), o = oc.getContext('2d');
    o.font = `800 ${fs}px ${FONT}`; const wpx = Math.ceil(o.measureText(str).width) + S * 2;
    oc.width = wpx; oc.height = rows * S + S * 2; o.font = `800 ${fs}px ${FONT}`; o.fillStyle = '#fff'; o.textBaseline = 'alphabetic'; o.fillText(str, S, S + rows * S);
    const img = o.getImageData(0, 0, oc.width, oc.height).data, cols = Math.ceil(oc.width / S), cells = [];
    for (let cy = 0; cy < rows; cy++) for (let cx = 0; cx < cols; cx++) {
      let a = 0; for (let yy = 0; yy < S; yy++) for (let xx = 0; xx < S; xx++) { const px = cx * S + xx, py = S + cy * S + yy; if (px < oc.width) a += img[(py * oc.width + px) * 4 + 3]; }
      if (a / (S * S * 255) > 0.42) cells.push([cx, cy]);
    }
    const minX = Math.min(...cells.map((c) => c[0])), maxX = Math.max(...cells.map((c) => c[0]));
    const g = { cols: maxX - minX + 1, rows, cells: cells.map(([x, y]) => [x - minX, y]).sort((a, b) => a[1] - b[1] || a[0] - b[0]) };
    gcache.set(key, g); return g;
  }
  // draws a glyph: color(i, n) -> colour or null (unlit cells are drawn as dim outlines when dim is given)
  function drawGlyph(g, x, y, cell, color, dim = null) {
    const n = g.cells.length, gap = Math.max(1, Math.round(cell * 0.14));
    g.cells.forEach(([cx, cy], i) => { const c = typeof color === 'function' ? color(i, n) : color; const px = x + cx * cell, py = y + cy * cell;
      if (c) { pg.fillStyle = c; pg.fillRect(px, py, cell - gap, cell - gap); } else if (dim) { pg.fillStyle = dim; pg.fillRect(px, py, cell - gap, cell - gap); } });
    return g.cols * cell;
  }
  const fitGlyph = (str, rows, maxW, maxH) => { const g = glyph(str, rows); return { g, cell: Math.floor(Math.min(maxW / g.cols, maxH / g.rows)) }; };

  // the night strip: nine hour-columns, three blocks wide, one block per commit; grow(i) 0..1 is how far column i has built
  function nightStrip(x, yFloor, cell, colGap, opt = {}) {
    const gap = Math.max(1, Math.round(cell * 0.18)), colW = 3 * cell, step = colW + colGap, lab = opt.labelS || 18;
    pg.fillStyle = opt.floor || TEAL; pg.fillRect(x - 6, yFloor + 3, step * HOURS.length - colGap + 12, 2);
    HOURS.forEach(({ h, n }, i) => {
      const cx = x + i * step, k = opt.grow ? opt.grow(i) : 1, shown = Math.round(n * k);
      for (let j = 0; j < shown; j++) { const r = Math.floor(j / 3), c = j % 3; pg.fillStyle = opt.color ? opt.color(i, j) : TEAL; pg.fillRect(cx + c * cell, yFloor - (r + 1) * cell + gap, cell - gap, cell - gap); }
      if (n === 0 && (!opt.grow || opt.grow(i) > 0)) { pg.save(); pg.strokeStyle = SOFT; pg.globalAlpha *= 0.7; pg.setLineDash([4, 4]); pg.lineWidth = 1.5; pg.strokeRect(cx + 1, yFloor - cell * 4, colW - 3, cell * 4 - 2); pg.restore(); }
      if (opt.labels !== false) txt(h, cx + colW / 2 - gap / 2, yFloor + 8 + lab, lab, 700, opt.labelColor ? opt.labelColor(i) : SOFT, 'center', MONO);
      if (opt.counts && k >= 1) { const rows = Math.ceil(n / 3); txt(String(n), cx + colW / 2 - gap / 2, yFloor - rows * cell - 8 - (n === 0 ? cell * 4 : 0), lab, 700, n === 0 ? SOFT : INK, 'center', MONO); }
    });
    return { step, colW, width: step * HOURS.length - colGap };
  }

  // the page grid: our own 40-column grid, navy to navy2, faint teal lines
  function grid(W, H) {
    pg.fillStyle = NAVY; pg.fillRect(0, 0, W, H);
    const gr = pg.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(18,38,58,0.95)'); gr.addColorStop(1, 'rgba(18,38,58,0.15)'); pg.fillStyle = gr; pg.fillRect(0, 0, W, H);
    const cw = W / 40, chh = cw * 1.25; pg.fillStyle = 'rgba(95,208,197,0.055)';
    for (let x = 0; x <= W; x += cw) pg.fillRect(Math.round(x), 0, 1, H);
    for (let y = 0; y <= H; y += chh) pg.fillRect(0, Math.round(y), W, 1);
  }
  // a row that arrives behind a block cursor, left to right, in whole characters
  function arrive(t, t0, dur, x, y, wpx, hpx, draw) {
    const k = prog(t, t0, t0 + dur); if (k <= 0) return 0;
    if (k >= 1) { draw(); return 1; }
    const cut = x + Math.round(wpx * outCubic(k) / 12) * 12;
    pg.save(); pg.beginPath(); pg.rect(x - 40, y - hpx, cut - x + 40, hpx * 2); pg.clip(); draw(); pg.restore();
    pg.fillStyle = AMBER; pg.fillRect(cut, y - hpx * 0.78, 12, hpx * 0.95);
    return k;
  }

  // monospace that fits: tightens its letter spacing (never below -1.4 px) before it would overflow
  const monoFit = (s, size, weight, maxW) => { const w0 = tw(s, size, weight, MONO); for (let sp = 0; sp >= -1.4; sp -= 0.2) if (w0 + sp * s.length <= maxW) return sp; return -1.4; };
  const wrapW = (s, size, weight, maxW, font = FONT) => { const out = []; let line = ''; for (const wd of s.split(' ')) { const t2 = line ? line + ' ' + wd : wd; if (line && tw(t2, size, weight, font) > maxW) { out.push(line); line = wd; } else line = t2; } out.push(line); return out; };

  // ---------- the cover: the payoff as a picture, held still ----------
  function cover(o) {
    const D = LAY[o]; grid(D.W, D.H);
    const fit = (maxW, sizes) => sizes.find((s) => COVER.every((l) => tw(l, s, 800) <= maxW)) || sizes[sizes.length - 1];
    if (o === 'land') {
      // everything that matters inside x 352..928 (the 4:5 crop of the centre square) and above y 576
      const hs = fit(568, [44, 42, 40, 38, 36]);
      txt(COVER[0], 640, 166, hs, 800, INK, 'center'); txt(COVER[1], 640, 166 + hs * 1.2, hs, 800, AMBER, 'center');
      nightStrip(360, 506, 11, 5, { labelS: 20, color: (i) => (HOURS[i].n === NMAX ? AMBER : TEAL) });
      txt('commits per hour, UTC', 362, 270, 20, 600, SOFT, 'left', MONO);
      const { g, cell: gc } = fitGlyph(String(NWAIT), 15, 200, 222); drawGlyph(g, 916 - g.cols * gc, 272, gc, AMBER);
      txt('wait for you', 916, 272 + g.rows * gc + 32, 22, 700, AMBER, 'right', MONO);
      txt(COVER_SRC, 640, 628, 18, 400, SOFT, 'center', MONO);
    } else {
      // inside y 280..1000 (centre square and 4:5 crop), nothing that matters below y 1024
      const hs = fit(664, [48, 46, 44, 42, 40, 38]);
      txt(COVER[0], 360, 350, hs, 800, INK, 'center'); txt(COVER[1], 360, 350 + hs * 1.2, hs, 800, AMBER, 'center');
      nightStrip(40, 900, 14, 5, { labelS: 20, color: (i) => (HOURS[i].n === NMAX ? AMBER : TEAL) });
      txt('commits per hour, UTC', 40, 958, 20, 600, SOFT, 'left', MONO);
      const { g, cell: gc } = fitGlyph(String(NWAIT), 15, 220, 290); drawGlyph(g, 680 - g.cols * gc, 480, gc, AMBER);
      txt('wait for you', 680, 480 + g.rows * gc + 34, 22, 700, AMBER, 'right', MONO);
      txt('git history, read 29 Nov 13:20 UTC', 360, 1090, 18, 400, SOFT, 'center', MONO);
      txt(`decisions feed, updated ${FEED_UPD.day} ${FEED_UPD.time} UTC`, 360, 1116, 18, 400, SOFT, 'center', MONO);
    }
  }

  // ---------- the page frame: number in blocks (and its subpage), title, page tabs, the presenter's window, footer ----------
  function frame(o, pi, sub = null, hasWin = true, subHot = 0) {
    const D = LAY[o], P = PAGES[pi], land = o === 'land'; grid(D.W, D.H);
    const nw = drawGlyph(glyph(P.n, 9), D.m, D.numY, 5, AMBER);
    let tx = D.m + nw + 16;
    if (sub) { const sw = tw(sub, 22, 700, MONO) + 12; pg.fillStyle = subHot > 0 ? `rgba(255,200,87,${0.9 * subHot})` : 'rgba(95,208,197,0.14)'; pg.fillRect(tx, D.numY + 18, sw, 30); txt(sub, tx + 6, D.numY + 41, 22, 700, subHot > 0.5 ? NAVY : TEAL, 'left', MONO); tx += sw + 16; }
    // the page tabs: where we are in the brief
    let x = D.tabsR; for (let i = PAGES.length - 1; i >= 1; i--) { const s = PAGES[i].n, w = tw(s, 20, 700, MONO) + 16; x -= w; const on = i === pi;
      pg.fillStyle = on ? AMBER : 'rgba(95,208,197,0.12)'; pg.fillRect(x, D.tabsY - 21, w - 6, 29); txt(s, x + (w - 6) / 2, D.tabsY, 20, 700, on ? NAVY : TEAL, 'center', MONO); x -= 4; }
    const tabsL = x;
    // the title: the main words in ink, any qualifier lighter; on one line where it fits at 32 px or more
    const [main, extra] = P.title;
    if (land) {
      const avail = tabsL - 16 - tx, size = [36, 34, 32].find((s) => tw(main, s, 800) + (extra ? 10 + tw(extra, s, 500) : 0) <= avail) || 32;
      txt(main, tx, D.titleY, size, 800, INK); if (extra) txt(extra, tx + tw(main, size, 800) + 10, D.titleY, size, 500, SOFT);
    } else {
      const avail = D.ruleR - D.m;
      if (!extra || tw(main, 36, 800) + 10 + tw(extra, 36, 500) <= avail) { txt(main, D.m, D.titleY, 36, 800, INK); if (extra) txt(extra, D.m + tw(main, 36, 800) + 10, D.titleY, 36, 500, SOFT); }
      else { txt(main, D.m, D.titleY - 14, 34, 800, INK); txt(extra, D.m, D.titleY + 26, 32, 500, SOFT); }
    }
    pg.fillStyle = TEAL; pg.fillRect(D.m, D.ruleY, (hasWin ? D.ruleR : D.W - D.m) - D.m, 3);
    if (tw(P.foot, 18, 400, MONO) <= D.W - 2 * D.m) txt(P.foot, D.m, D.footY, 18, 400, SOFT, 'left', MONO);
    else P.foot.split(' · ').forEach((s, i, a) => txt(s, D.m, D.footY - (a.length - 1 - i) * 24, 18, 400, SOFT, 'left', MONO));
    if (!hasWin) return;
    // the presenter's window: a hole the 3D presenter shows through, with a teal frame
    const w = D.win; pg.clearRect(w.x, w.y, w.w, w.h);
    pg.strokeStyle = TEAL; pg.lineWidth = 2; pg.strokeRect(w.x - 4, w.y - 4, w.w + 8, w.h + 8);
    pg.fillStyle = TEAL; pg.fillRect(w.x - 4, w.y - 4, 26, 4); pg.fillRect(w.x + w.w - 22, w.y + w.h, 26, 4);
  }
  // the presenter's highlight: the row being read, joined to the presenter's window
  function highlight(o, y0, y1, k) {
    if (k <= 0) return;
    const D = LAY[o], B = D.body, w = D.win, land = o === 'land';
    pg.save(); pg.globalAlpha = k;
    pg.fillStyle = 'rgba(255,200,87,0.11)'; pg.fillRect(B.x - 10, y0, (land ? w.x - 6 : B.r + 10) - (B.x - 10), y1 - y0);
    pg.fillStyle = AMBER; pg.fillRect(B.x - 10, y0, 3, y1 - y0);
    if (land) { pg.fillRect(w.x - 6, y0, 2, y1 - y0); }
    else { const xr = 708, yb = w.y + w.h + 4; pg.fillRect(xr, yb, 2, (y0 + y1) / 2 - yb); pg.fillRect(B.r + 10, (y0 + y1) / 2 - 1, xr - B.r - 8, 2); pg.fillRect(w.x + w.w - 30, yb, xr - (w.x + w.w - 30) + 2, 2); }
    pg.restore();
  }

  // P800: the index, the three counts side by side, the night below
  function page0(o, tl) {
    const D = LAY[o], land = o === 'land'; frame(o, 0, null, false);
    const items = [[String(NWAIT), AMBER, UNLIT_A, 'P801', 'waiting'], [String(TOTAL), TEAL, UNLIT_T, 'P802', 'commits'], [String(NDONE), TEAL, UNLIT_T, 'P803', 'decided']];
    const L0 = D.m, R0 = D.W - D.m, colW = (R0 - L0) / 3, rows = 12, gy = land ? 220 : 318, gh = land ? 96 : 132;
    const cell = Math.floor(Math.min((colW - (land ? 40 : 14)) / glyph(String(TOTAL), rows).cols, gh / rows));
    items.forEach(([n, col, unlit, pn, word], i) => {
      const g = glyph(n, rows), cx = L0 + colW * (i + 0.5), k = prog(tl, 0.15 + i * 0.25, 0.75 + i * 0.25); if (k <= 0) return;
      const shown = Math.round(g.cells.length * outCubic(k));
      drawGlyph(g, Math.round(cx - g.cols * cell / 2), gy, cell, (j) => (j < shown ? col : null), unlit);
      pg.save(); pg.globalAlpha = prog(tl, 0.55 + i * 0.25, 0.85 + i * 0.25);
      txt(pn, cx, gy + rows * cell + 34, 22, 700, col, 'center', MONO); txt(word, cx, gy + rows * cell + 68, 28, 700, INK, 'center');
      pg.restore();
    });
    const scan = prog(tl, 0.35, 1.35) * HOURS.length, grow = (i) => outCubic(clamp(scan - i));
    if (land) { nightStrip(486, 552, 8, 10, { labelS: 20, grow, color: (i) => (HOURS[i].n === NMAX ? AMBER : TEAL) }); txt('commits per hour, UTC', 812, 552, 20, 600, SOFT, 'left', MONO); }
    else { nightStrip(124, 860, 14, 12, { labelS: 20, grow, color: (i) => (HOURS[i].n === NMAX ? AMBER : TEAL) }); txt('commits per hour, UTC', 360, 926, 20, 600, SOFT, 'center', MONO); }
  }

  // P801: open asks from yesterday, two subpages of four; the highlight follows the row being read
  function page1(o, tl) {
    const D = LAY[o], B = D.body, land = o === 'land';
    const sub = tl < SUB_SPLIT ? 0 : 1, st = sub ? tl - SUB_SPLIT : tl, rows = WAIT.slice(sub * PER_SUB, sub * PER_SUB + PER_SUB);
    frame(o, 1, `${sub + 1}/2`, true, sub ? 1 - prog(st, 0, 0.5) : 0);
    const rh = land ? 72 : 136, y0 = B.y + 40;
    const stampW = tw('asked 28 Nov 14:30', 20, 700, MONO), ax0 = land ? B.x + 22 + stampW + 16 : B.x + 22, ax1 = B.r;
    const X = (m) => ax0 + (m - AX_A) / (AX_B - AX_A) * (ax1 - ax0);
    // the night band: the asks came before it, and all of them are still open after it
    const top = B.y + 6, bot = y0 + (PER_SUB - 1) * rh + (land ? 26 : 62);
    pg.fillStyle = 'rgba(95,208,197,0.07)'; pg.fillRect(X(NIGHT_A), top, X(NIGHT_B) - X(NIGHT_A), bot - top);
    pg.fillStyle = 'rgba(95,208,197,0.35)'; pg.fillRect(X(NIGHT_A), top, 1, bot - top); pg.fillRect(X(NIGHT_B), top, 1, bot - top);
    txt(`night, ${WIN0.time} to ${WIN1.time}`, (X(NIGHT_A) + X(NIGHT_B)) / 2, B.y - 2, 18, 700, TEAL, 'center', MONO);
    txt(`${dt('2026-11-28T12:00Z').day} 12:00`, ax0, bot + 24, 18, 700, SOFT, 'left', MONO);
    txt(`still waiting at ${FEED_UPD.day} ${FEED_UPD.time}`, ax1, bot + 24, 18, 700, AMBER, 'right', MONO);
    let arrived = 0;
    rows.forEach((it, i) => {
      const y = y0 + i * rh, t0 = ROW0 + i * ROWGAP;
      if (st >= t0) arrived = i + 1;
      const k = arrive(st, t0, 0.4, B.x, land ? y : y + 30, B.r - B.x, land ? 26 : 60, () => {
        pg.fillStyle = AMBER; pg.fillRect(B.x, y - 17, 10, 20);
        if (land) { txt(`asked ${it.day} ${it.time}`, B.x + 22, y, 20, 700, TEAL, 'left', MONO); txt(it.line, ax0, y, 20, 600, INK, 'left', MONO, monoFit(it.line, 20, 600, ax1 - ax0)); }
        else { txt(`asked ${it.day} ${it.time} UTC`, B.x + 22, y, 20, 700, TEAL, 'left', MONO); txt(it.line, B.x + 22, y + 34, 20, 600, INK, 'left', MONO, monoFit(it.line, 20, 600, B.r - B.x - 22)); }
      });
      const kb = ease(prog(st, t0 + 0.15, t0 + 0.95));
      if (kb > 0) { const by = land ? y + 16 : y + 54, x0 = X(it.m), x1 = x0 + (ax1 - x0) * kb; pg.fillStyle = 'rgba(255,200,87,0.85)'; pg.fillRect(x0, by, x1 - x0, 3); pg.fillRect(x0, by - 4, 2, 11); }
    });
    if (arrived > 0) { const y = y0 + (arrived - 1) * rh; highlight(o, land ? y - 30 : y - 30, land ? y + 26 : y + 66, prog(st, ROW0 + (arrived - 1) * ROWGAP, ROW0 + (arrived - 1) * ROWGAP + 0.2)); }
    const lit = sub * PER_SUB + arrived;
    const c = D.count, { g, cell } = fitGlyph(String(NWAIT), 15, land ? c.w : 150, c.h);
    const per = Math.ceil(g.cells.length / NWAIT), gx = land ? c.x + c.w - g.cols * cell : c.x;
    drawGlyph(g, gx, c.y, cell, (i) => (Math.floor(i / per) < lit ? AMBER : null), UNLIT_A);
    const cap = lit === NWAIT ? 'waiting on you' : `${lit} of ${NWAIT}`;
    if (land) txt(cap, c.x + c.w, c.y + c.h + 30, 20, 700, AMBER, 'right', MONO);
    else txt(cap, c.x + g.cols * cell + 24, c.y + c.h - 8, 24, 700, AMBER, 'left', MONO);
  }

  // P802: the night by hour, then by agent; one block per commit throughout
  const T2_SCAN = [0.35, 2.9], T2_AG = 3.1;
  function page2(o, tl) {
    const D = LAY[o], B = D.body; frame(o, 2);
    const land = o === 'land';
    const cell = land ? 11 : 12, colGap = land ? 9 : 13, sx = land ? B.x + 8 : B.x + 16, floor = land ? 520 : 760;
    const scan = prog(tl, T2_SCAN[0], T2_SCAN[1]) * HOURS.length, grow = (i) => outCubic(clamp((scan - i) / 0.8));
    const after = prog(tl, T2_AG - 0.2, T2_AG + 0.4);
    pg.save(); pg.globalAlpha = 1 - 0.45 * after;
    txt(land ? 'by hour, UTC' : 'by hour, UTC · 1 block = 1 commit', sx - 8, land ? 232 : 470, 20, 600, SOFT, 'left', MONO);
    if (land) txt('1 block = 1 commit', sx - 8, 258, 20, 600, SOFT, 'left', MONO);
    const s = nightStrip(sx, floor, cell, colGap, { labelS: 20, counts: true, grow, color: (i) => (HOURS[i].n === NMAX ? AMBER : TEAL),
      labelColor: (i) => (scan > i && scan < i + 1 ? AMBER : SOFT) });
    if (scan > 0 && scan < HOURS.length) { const cx = sx + Math.min(scan, HOURS.length - 0.001) * s.step - colGap / 2; pg.fillStyle = AMBER; pg.fillRect(cx, floor - 17 * cell, 2, 17 * cell + 8); }
    pg.restore();
    // the count fills, left to right, as the night is walked
    const c = D.count, { g, cell: gc } = fitGlyph(String(TOTAL), 12, c.w, c.h);
    let cum = 0; HOURS.forEach((x, i) => { cum += x.n * grow(i); });
    const byX = g.cells.map((p, i) => [p[0], i]).sort((a, b) => a[0] - b[0]), rank = new Map(byX.map(([, i], r) => [i, r]));
    const gx = land ? c.x + c.w - g.cols * gc : c.x;
    drawGlyph(g, gx, c.y, gc, (i) => (rank.get(i) < Math.round(g.cells.length * cum / TOTAL) ? TEAL : null), UNLIT_T);
    if (land) txt('commits overnight', c.x + c.w, c.y + c.h + 30, 20, 700, TEAL, 'right', MONO);
    else { txt('commits', c.x + g.cols * gc + 20, c.y + c.h - 34, 20, 700, TEAL, 'left', MONO); txt('overnight', c.x + g.cols * gc + 20, c.y + c.h - 8, 20, 700, TEAL, 'left', MONO); }
    // by agent: the same night, counted by who made each commit
    if (tl > T2_AG - 0.1) {
      const ax = land ? 470 : B.x, ay = land ? 236 : 830, rh = land ? 39 : 38, bc = 7, nameW = Math.max(...AGENTS.map((a) => tw(a.name, 20, 600, MONO))) + 12;
      txt('by agent · the same 140', ax, ay - 4, 20, 600, SOFT, 'left', MONO);
      AGENTS.forEach((a, i) => {
        const y = ay + 32 + i * rh, k = outCubic(prog(tl, T2_AG + 0.1 + i * 0.13, T2_AG + 0.55 + i * 0.13)); if (k <= 0) return;
        pg.save(); pg.globalAlpha = clamp(k * 3);
        txt(a.name, ax, y, 20, 600, a.name === 'unnamed agent' ? SOFT : INK, 'left', MONO);
        const shown = Math.round(a.n * k), bx = ax + nameW;
        for (let j = 0; j < shown; j++) { const col = Math.floor(j / 2), r = j % 2; pg.fillStyle = i === 0 ? AMBER : TEAL; pg.fillRect(bx + col * bc, y - 17 + r * bc, bc - 1, bc - 1); }
        if (k >= 1) txt(String(a.n), bx + Math.ceil(a.n / 2) * bc + 8, y, 20, 700, i === 0 ? AMBER : INK, 'left', MONO);
        pg.restore();
      });
    }
  }

  // P803: decided overnight, each a bold line and a plain line; one amber tick at 01:30 on a clean 22 to 06 axis
  function page3(o, tl) {
    const D = LAY[o], B = D.body; frame(o, 3);
    const land = o === 'land', tx = B.x + 22, maxW = B.r - tx;
    let y = B.y + (land ? 34 : 40), lit = 0, read = -1;
    const spans = [];
    DONE.forEach((it, i) => {
      const t0 = 0.35 + i * 0.9, bold = wrapW(it.lines[0], 22, 700, maxW), plain = wrapW(it.lines[1], 20, 400, maxW), y00 = y;
      const hh = 34 + bold.length * 30 + plain.length * 28;
      const k = arrive(tl, t0, 0.5, B.x, y + hh / 2 - 20, B.r - B.x, hh, () => {
        pg.fillStyle = TEAL; pg.fillRect(B.x, y00 - 17, 10, 20);
        txt(`decided ${it.day} ${it.time} UTC`, tx, y00, 20, 700, TEAL, 'left', MONO);
        bold.forEach((s, j) => txt(s, tx, y00 + 34 + j * 30, 22, 700, INK));
        plain.forEach((s, j) => txt(s, tx, y00 + 34 + bold.length * 30 + j * 28, 20, 400, INK));
      });
      if (k >= 1) lit++;
      if (tl >= t0) read = i;
      spans.push([y00 - 30, y00 + hh - 16, t0]);
      y += hh + (land ? 26 : 40);
    });
    if (read >= 0) highlight(o, spans[read][0], spans[read][1], prog(tl, spans[read][2], spans[read][2] + 0.2));
    // the axis: 22:00 to 06:00, nothing else on it but the moment both were decided
    const k = prog(tl, 1.5, 2.0);
    if (k > 0) {
      const a0 = land ? 80 : 60, a1 = land ? 940 : 624, ay = land ? 522 : 830, stepX = (a1 - a0) / (HOURS.length - 1);
      pg.save(); pg.globalAlpha = k;
      pg.fillStyle = SOFT; pg.fillRect(a0, ay, a1 - a0, 2);
      HOURS.forEach(({ h }, i) => { const x = a0 + i * stepX; pg.fillRect(x - 1, ay - 6, 2, 14); txt(h, x, ay + 32, 20, 700, SOFT, 'center', MONO); });
      txt('UTC', a1 + 26, ay + 32, 18, 700, SOFT, 'left', MONO);
      const hm = DONE[0].m, base = mins(DATA.window.from), px = a0 + ((hm - base) / 60) * stepX, drop = outCubic(prog(tl, 1.8, 2.3));
      pg.fillStyle = AMBER; pg.fillRect(px - 2, ay - 52 - (1 - drop) * 24, 5, 58 + (1 - drop) * 24 * 0);
      txt(`both decided at ${DONE[0].time}`, px, ay - 64, 20, 700, AMBER, 'center', MONO);
      pg.restore();
    }
    const c = D.count, { g, cell } = fitGlyph(String(NDONE), 15, land ? c.w : 150, c.h);
    const per = Math.ceil(g.cells.length / NDONE), gx = land ? c.x + c.w - g.cols * cell : c.x;
    drawGlyph(g, gx, c.y, cell, (i) => (Math.floor(i / per) < lit ? TEAL : null), UNLIT_T);
    if (land) txt('decided overnight', c.x + c.w, c.y + c.h + 30, 20, 700, TEAL, 'right', MONO);
    else txt('decided overnight', c.x + g.cols * cell + 24, c.y + c.h - 8, 24, 700, TEAL, 'left', MONO);
  }
  const PAGE_FN = [page0, page1, page2, page3];

  // the presenter's camera: straight on, so the mosaic page fills its window exactly
  function presenterShot(o, w, h, k) {
    const win = LAY[o].win, fov = 20, Z = 1.45, Hv = PH * h / (win.h * k * Z), D = Hv / (2 * Math.tan(fov * Math.PI / 360));
    const lx = -((win.x + win.w / 2) * k - w / 2) * Hv / h, ly = PH * 0.4 + ((win.y + win.h / 2) * k - h / 2) * Hv / h;
    return { pos: [lx, ly, D], look: [lx, ly, 0], fov };
  }

  function render(t0, w, h) {
    const t = reduced ? REDUCED_T : clamp(t0, 0, SECONDS);
    const portrait = h > w, o = portrait ? 'port' : 'land', D = LAY[o], P = portrait ? LAYER.port : LAYER.land, k = w / D.W;
    stage.setSize(w, h);
    for (const cv of [pageCv, layCv]) if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    uRes.value.set(w, h);
    const cov = t <= T_COVER;

    // the presenter (hidden on the cover)
    const f = director.frame(Math.max(t, T_COVER));
    stage.setCamera(presenterShot(o, w, h, k));
    stage.render(f.poses, f.springs, t, cov ? [] : null);

    // the page, and the wipes between pages
    pg.setTransform(k, 0, 0, k, 0, 0); pg.clearRect(0, 0, D.W, D.H); pg.textBaseline = 'alphabetic'; pg.globalAlpha = 1;
    const pageAt = (i) => (i < 0 ? () => cover(o) : () => PAGE_FN[i](o, t - (P_START[i] + WD)));
    let cur = -1; for (let i = 0; i < P_START.length; i++) if (t >= P_START[i]) cur = i;
    const inWipe = cur >= 0 && t < P_START[cur] + WD;
    if (cov) cover(o);
    else if (inWipe) {
      const kk = ease(prog(t, P_START[cur], P_START[cur] + WD)), sx = L.wipeSplit(kk, D.W);
      pg.save(); pg.beginPath(); pg.rect(sx, 0, D.W, D.H); pg.clip(); pageAt(cur - 1)(); pg.restore();
      pg.save(); pg.beginPath(); pg.rect(0, 0, sx, D.H); pg.clip(); pageAt(cur)(); pg.restore();
      const bar = Math.round(D.W * 0.14); pg.fillStyle = AMBER; pg.fillRect(sx - bar, 0, bar, D.H); pg.fillStyle = TEAL; pg.fillRect(sx - 6, 0, 6, D.H);
    } else pageAt(cur)();

    // the layer: bug, AI label, clock, and the ticker carrying the page index
    ly.setTransform(k, 0, 0, k, 0, 0); ly.clearRect(0, 0, D.W, D.H); ly.textBaseline = 'alphabetic'; ly.globalAlpha = 1;
    L.persistent(D.W, D.H, P, true);
    L.ticker(cov ? 0 : t - T_COVER, D.W, D.H, TICK, P);
    const ls = P.tickS * 0.78, lw = L.tw('THE LATEST', ls, 800, 1.5) + 28, y0 = D.H - P.tickH, by = y0 + P.tickH / 2 + P.tickS * 0.36;
    ly.fillStyle = TEAL; ly.fillRect(0, y0 + 2, lw, P.tickH - 2); L.txt('PAGES', 14, by, ls, 800, NAVY, 'left', 1.5);

    pageTex.needsUpdate = true; layTex.needsUpdate = true;
    renderer.autoClear = false; renderer.render(pageScene, hudCam); renderer.render(layScene, hudCam); renderer.autoClear = true;
  }

  function dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
