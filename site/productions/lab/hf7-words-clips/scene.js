// The Higgsfield showreel, v0.6, vertical first: beats 6 and 7 in one component, one picture at a time, full frame.
// Timed to the voice at natural speed (cues from the film lead, 3 Dec 2026). Two spans:
// [0, 10.6] words. The two model names, large on clean navy ("Two image models"). Then each infographic alone, its full
// width shown, its name above it: SR-02 (Nano Banana 2) as "the same five steps" are underlined, SR-16 (GPT Image) on
// "words and all". On "Both spelled every word right" SR-16 takes a tick by each word and 5/5, then SR-02 does the same.
// On "GPT Image was crisper" the same word, "Treatment", from each picture at the same letter height, one above the other
// (two tiles), and "crisper" lands, amber, by GPT Image.
// [10.6, 21.0] clips. The cost chart, drawn by code on navy: a small reference row "A still: 2" set apart, then four
// clip rows. The bars fill on the words: Smoke and Stinger on "Of these four", the mist loop on "one was worth keeping".
// On "a slow mist loop" the loop itself fills the frame, playing (a push, no crossfade). Back on the chart, the 80 grows
// on "The eighty-credit one", dashed coral, "from a weak still".
// Review fixes over v0.5 (lab/hf6-words-clips): no split halves and no stacked bands; names on clean ground; nothing
// cropped mid-word; every word and pill between 10% and 66% of the height (the player's captions sit below, the Reels
// bar above); the chart says "Drawn by code", never "Video made by AI".
// Design: higgsfield-showreel/design.md. The generated pictures are never retouched: code lays words, ticks and lines
// over them. A lab scene component (see ../harness.js). render(t) is a pure function of t. Apache-2.0.
export const meta = {
  id: 'hf7-words-clips',
  title: 'Higgsfield: words and clips, one picture at a time (v0.6)',
  beat: 'Two image models spelled the same five steps right; GPT Image was crisper. Clips cost far more: of four, one was worth keeping, and the 80-credit one failed from a weak start.',
  seconds: 21,
  spans: { words: [0, 10.6], clips: [10.6, 21] },
  sources: [
    { title: 'Higgsfield ledger (higgsfield.c): SR-02, SR-16', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' },
    { title: 'Higgsfield ledger (higgsfield.c): T3, SR-05, SR-06, SR-08', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' },
  ],
};

const INK = '#f4f1e8', NAVY = '#0b1420', NAVY2 = '#12263a', AMBER = '#ffc857', TEAL = '#5fd0c5', CORAL = '#ff6b5e';
const PILL_BG = 'rgba(11,20,32,0.82)';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const AI_IMG = 'Image made by AI', AI_VID = 'Video made by AI', CODE = 'Drawn by code';

// words: the two pictures; each step's word as a box [x0, y0, x1, y1] in the picture's pixels (from hf4-words);
// box = the part of the picture shown: all its words (title included) with a margin of its own navy round them, which
// is feathered into a blurred copy of the picture so it reads as one picture, edge to edge
const PICS = [
  { file: 'sr02-infographic.webp', model: 'Nano Banana 2', box: [15, 55, 1065, 1240],
    words: [[146, 647, 242, 679], [433, 649, 646, 679], [848, 648, 924, 679], [294, 1074, 424, 1106], [631, 1060, 813, 1133]] },
  { file: 'sr16-infographic.webp', model: 'GPT Image', box: [30, 15, 1050, 1340],
    words: [[479, 255, 655, 310], [463, 498, 835, 549], [478, 729, 625, 783], [472, 949, 706, 1003], [397, 1186, 906, 1238]] },
];
const LOUPE_WORD = 1; // "Treatment", well clear of the "Signed by the owner" row
// clips (sheets 6 x 4, 24 frames of 480 x 270); costs in credits from the ledger. Names: v0.5's, except SR-06, whose
// ledger note is a smoke burst mid-clip (named "Smoke" by the film lead, so it is not read as a second mist loop)
const CLIPS = [
  { file: 't3-mist-sheet-480.webp', name: 'Mist loop', cost: 14.5, text: '14.5', secs: 5.2, good: true },
  { file: 'sr06-sheet-480.webp', name: 'Smoke', cost: 14, text: '14' },
  { file: 'sr08-sheet-480.webp', name: 'Stinger', cost: 18, text: '18' },
  { file: 'sr05-sheet-480.webp', name: 'Moving plate', cost: 80, text: '80', weak: true },
];
const STILL = 2;

// ---- timings, seconds from each span's start ----
// words: shots [in, out]; each push takes PUSH s; cues from the voice
const PUSH = 0.26;
const SHOTS = [[-1, 1.5], [1.5, 3.72], [3.72, 6.3], [6.3, 7.62], [7.62, 99]]; // names, SR-02, SR-16, SR-02, the two words
const W_NAMES = [0.25, 0.8], W_LINE = [2.35, 0.24], W_LINE16 = [4.06, 0.16], W_TICK16 = [5.6, 0.13], W_TICK02 = [6.62, 0.11], W_GPT = 7.95, W_CRISP = 8.95;
// clips: chart, then the mist loop between two pushes, then the chart again
const C0 = 10.6, C_REF = 0.25, C_SCALE = 0.95, C_ROWS = 2.36, C_BAD = 2.62, C_MIST = 3.4, C_OUT = 4.85, C_BACK = 6.55, C_80 = 6.95, C_FAIL = 8.05, C_WEAK = 8.55;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lerp = (a, b, k) => a + (b - a) * k;
const R = (x, y, w, h) => ({ x, y, w, h });
const shift = (r, dx, dy = 0) => R(r.x + dx, r.y + dy, r.w, r.h);
const cover = (iw, ih, p, zoom = 1, ax = 0.5, ay = 0.5) => { const s = Math.max(p.w / iw, p.h / ih) * zoom, w = iw * s, h = ih * s; return R(p.x + (p.w - w) * ax, p.y + (p.h - h) * ay, w, h); };

// one panel: a rect of the canvas, filled by a picture placed at uImg (any size, may overrun); where the picture does not
// reach, a blurred, darkened copy of itself covers the panel, so the frame stays edge to edge
const VS = `uniform vec2 uCanvas; uniform vec4 uPanel; varying vec2 vPx;
void main(){ vec2 p = vec2(uv.x, 1.0 - uv.y); vPx = uPanel.xy + p * uPanel.zw;
  gl_Position = vec4(vPx.x / uCanvas.x * 2.0 - 1.0, 1.0 - vPx.y / uCanvas.y * 2.0, 0.0, 1.0); }`;
const FS = `precision highp float;
uniform sampler2D map; uniform vec4 uImg, uBg, uSub; uniform float uSat, uBright, uAlpha, uFeather, uBgBright;
varying vec2 vPx;
vec2 tuv(vec2 q){ return uSub.xy + vec2(q.x, 1.0 - q.y) * uSub.zw; }
void main(){
  vec2 q = (vPx - uImg.xy) / uImg.zw;
  vec3 sharp = texture2D(map, tuv(clamp(q, 0.0, 1.0))).rgb;
  vec2 e = min(q, 1.0 - q) * uImg.zw;
  float m = smoothstep(0.0, uFeather, e.x) * smoothstep(0.0, uFeather, e.y);
  vec3 col = sharp;
  if (m < 0.999) {
    vec2 qb = (vPx - uBg.xy) / uBg.zw; vec3 b = vec3(0.0);
    for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) b += texture2D(map, tuv(clamp(qb + vec2(float(i), float(j)) * 0.035, 0.0, 1.0)), 5.0).rgb;
    col = mix(b / 9.0 * uBgBright, sharp, m);
  }
  float g = dot(col, vec3(0.299, 0.587, 0.114));
  gl_FragColor = vec4(mix(vec3(g), col, uSat) * uBright, uAlpha);
}`;

const loadImg = async (url) => { const im = new Image(); im.src = url; await im.decode(); return im; };

export async function create({ canvas, THREE, reduced }) {
  const url = (f) => new URL(`../hf-assets/${f}`, import.meta.url).href;
  const imgs = await Promise.all([...PICS, CLIPS[0]].map((p) => loadImg(url(p.file))));
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.setClearColor(new THREE.Color().setRGB(11 / 255, 20 / 255, 32 / 255, THREE.LinearSRGBColorSpace), 1); // navy, as written
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1);
  const trash = [], keep = (x) => { trash.push(x); return x; };
  const quad = keep(new THREE.PlaneGeometry(1, 1));
  const uCanvas = { value: new THREE.Vector2(1280, 720) };
  let W = 0, H = 0, L = null;

  // panels: SR-02 twice (a full shot and a word tile), SR-16 twice, the mist loop once
  const texs = imgs.map((img) => { const tx = keep(new THREE.Texture(img)); tx.colorSpace = THREE.NoColorSpace; tx.minFilter = THREE.LinearMipmapLinearFilter; tx.generateMipmaps = true; tx.anisotropy = 4; tx.needsUpdate = true; return tx; });
  const makePanel = (k, order, sheet = false) => {
    const img = imgs[k];
    const u = { map: { value: texs[k] }, uCanvas, uPanel: { value: new THREE.Vector4() }, uImg: { value: new THREE.Vector4() }, uBg: { value: new THREE.Vector4() },
      uSub: { value: new THREE.Vector4(0, 0, 1, 1) }, uSat: { value: 1 }, uBright: { value: 1 }, uAlpha: { value: 1 }, uFeather: { value: 1 }, uBgBright: { value: 0.4 } };
    const m = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS, transparent: true, depthTest: false, depthWrite: false })));
    m.frustumCulled = false; m.renderOrder = order; m.visible = false; scene.add(m);
    const iw = sheet ? 480 : img.naturalWidth, ih = sheet ? 270 : img.naturalHeight;
    const set = (panel, im, { frame = -1, bright = 1, feather = 1, bgBright = 0.4, sub = null } = {}) => {
      m.visible = panel.w > 0.5 && panel.x < W && panel.x + panel.w > 0;
      u.uPanel.value.set(panel.x, panel.y, panel.w, panel.h); u.uImg.value.set(im.x, im.y, im.w, im.h);
      const b = cover(iw, ih, panel); u.uBg.value.set(b.x, b.y, b.w, b.h);
      if (frame >= 0) { const c = frame % 6, r = Math.floor(frame / 6), hx = 0.5 / 2880, hy = 0.5 / 1080; u.uSub.value.set(c / 6 + hx, 1 - (r + 1) / 4 + hy, 1 / 6 - 2 * hx, 1 / 4 - 2 * hy); }
      if (sub) u.uSub.value.set(sub[0] / iw, 1 - sub[3] / ih, (sub[2] - sub[0]) / iw, (sub[3] - sub[1]) / ih);
      u.uBright.value = bright; u.uFeather.value = feather; u.uBgBright.value = bgBright;
    };
    return { img, iw, ih, set, mesh: m, hide: () => { m.visible = false; } };
  };
  const FULL = [makePanel(0, 1), makePanel(1, 2)], TILE = [makePanel(0, 3), makePanel(1, 4)], PM = makePanel(2, 5, true);
  const allPanels = [...FULL, ...TILE, PM];

  // every word and code-drawn mark: one 2D canvas over the pictures (premultiplied)
  const hudCv = document.createElement('canvas'), C = hudCv.getContext('2d'), hudTex = keep(new THREE.CanvasTexture(hudCv));
  hudTex.minFilter = THREE.LinearFilter; hudTex.generateMipmaps = false; hudTex.premultiplyAlpha = true;
  const hud = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: hudTex } },
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: 'varying vec2 v; void main(){ v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 v; void main(){ gl_FragColor = texture2D(map, v); }' })));
  hud.frustumCulled = false; hud.renderOrder = 50; scene.add(hud);

  // ---------- drawing helpers ----------
  const rrect = (x, y, w, h, r) => { C.beginPath(); C.moveTo(x + r, y); C.arcTo(x + w, y, x + w, y + h, r); C.arcTo(x + w, y + h, x, y + h, r); C.arcTo(x, y + h, x, y, r); C.arcTo(x, y, x + w, y, r); C.closePath(); };
  const font = (px, wt = 600) => `${wt} ${Math.round(px)}px ${FONT}`;
  const measure = (s, px, wt = 600) => { C.font = font(px, wt); return C.measureText(s).width; };
  // a navy pill holding runs of text on one line: [{ s, px, col, a }]; (x, y) top left; returns its rect
  const runsPill = (runs, x, y, a, { pad = 14, align = 'left', bg = PILL_BG } = {}) => {
    const px = Math.max(...runs.map((r) => r.px)), gap = px * 0.32, ws = runs.map((r) => measure(r.s, r.px, r.wt));
    const tw = ws.reduce((p, q) => p + q, 0) + gap * (runs.length - 1), ph = px * 1.32 + pad * 0.9, pw = tw + 2 * pad;
    const x0 = align === 'right' ? x - pw : align === 'center' ? x - pw / 2 : x;
    if (a > 0.002) {
      C.save(); C.globalAlpha = a;
      if (bg) { rrect(x0, y, pw, ph, Math.min(ph / 2, 14 * L.s)); C.fillStyle = bg; C.fill(); }
      let cx = x0 + pad; C.textBaseline = 'alphabetic'; C.fontVariantNumeric = 'tabular-nums';
      runs.forEach((r, i) => { C.font = font(r.px, r.wt); C.fillStyle = r.col; C.globalAlpha = a * (r.a ?? 1); C.fillText(r.s, cx, y + ph / 2 + px * 0.36); cx += ws[i] + gap; });
      C.restore();
    }
    return R(x0, y, pw, ph);
  };
  const pillH = (sc = L.s) => Math.round(28 * sc * 1.5);
  // design.md section 3: "Image/Video made by AI", solid ink pill, navy words, 28 px; (x, yb) bottom left
  const aiPill = (text, x, yb, a) => {
    if (a <= 0.002) return; const s = L.s, fs = 28 * s, ph = pillH(), pw = measure(text, fs) + fs;
    C.save(); C.globalAlpha = a; rrect(x, yb - ph, pw, ph, ph / 2); C.fillStyle = INK; C.fill();
    C.font = font(fs); C.fillStyle = NAVY; C.textBaseline = 'middle'; C.fillText(text, x + fs * 0.5, yb - ph / 2 + fs * 0.05); C.restore();
  };
  const codePill = (x, yb, a) => { // "Drawn by code": teal outline pill, teal words
    if (a <= 0.002) return; const s = L.s, fs = 28 * s, ph = pillH(), pw = measure(CODE, fs) + fs;
    C.save(); C.globalAlpha = a; rrect(x, yb - ph, pw, ph, ph / 2); C.fillStyle = PILL_BG; C.fill(); C.strokeStyle = TEAL; C.lineWidth = 2; C.stroke();
    C.font = font(fs); C.fillStyle = TEAL; C.textBaseline = 'middle'; C.fillText(CODE, x + fs * 0.5, yb - ph / 2 + fs * 0.05); C.restore();
  };
  const tickDisc = (x, y, r, k) => { // teal tick in a navy disc (the check), grows in
    if (k <= 0.001) return;
    C.save(); C.globalAlpha = clamp(k * 1.6); const rr = r * (0.6 + 0.4 * k);
    C.beginPath(); C.arc(x, y, rr, 0, 6.283); C.fillStyle = NAVY; C.fill(); C.strokeStyle = TEAL; C.lineWidth = Math.max(2, r * 0.16); C.stroke();
    C.beginPath(); C.lineCap = 'round'; C.lineJoin = 'round'; C.lineWidth = Math.max(2.5, r * 0.22);
    const p = [[-0.45, 0.02], [-0.12, 0.34], [0.48, -0.32]].map(([a, b]) => [x + a * rr, y + b * rr]), d = clamp(k * 1.3);
    C.moveTo(p[0][0], p[0][1]);
    if (d < 0.4) C.lineTo(lerp(p[0][0], p[1][0], d / 0.4), lerp(p[0][1], p[1][1], d / 0.4));
    else { C.lineTo(p[1][0], p[1][1]); C.lineTo(lerp(p[1][0], p[2][0], (d - 0.4) / 0.6), lerp(p[1][1], p[2][1], (d - 0.4) / 0.6)); }
    C.stroke(); C.restore();
  };
  const amberTick = (x, y, sz, k) => { // the wall's usable tick, drawn in, amber line only
    if (k <= 0.001) return; const p = [[-0.45, 0], [-0.12, 0.33], [0.5, -0.4]].map(([a, b]) => [x + a * sz, y + b * sz]);
    C.save(); C.strokeStyle = AMBER; C.lineWidth = Math.max(4, sz * 0.14); C.lineCap = 'round'; C.lineJoin = 'round'; C.beginPath(); C.moveTo(p[0][0], p[0][1]);
    if (k < 0.4) C.lineTo(lerp(p[0][0], p[1][0], k / 0.4), lerp(p[0][1], p[1][1], k / 0.4));
    else { C.lineTo(p[1][0], p[1][1]); C.lineTo(lerp(p[1][0], p[2][0], (k - 0.4) / 0.6), lerp(p[1][1], p[2][1], (k - 0.4) / 0.6)); }
    C.stroke(); C.restore();
  };
  const clipTo = (r) => { C.save(); C.beginPath(); C.rect(r.x, r.y, r.w, r.h); C.clip(); };
  const navyGround = (r) => { const g = C.createLinearGradient(0, 0, 0, L.h); g.addColorStop(0, NAVY); g.addColorStop(1, NAVY2); C.fillStyle = g; C.fillRect(r.x, r.y, r.w, r.h); };

  // ---------- layout ----------
  const layout = (w, h) => {
    const port = h > w, s = Math.min(w, h) / 720;
    const top = Math.round(h * 0.1 + 6 * s), floor = Math.round(h * 0.66); // every word between these two lines (a two-line caption reaches about 70%)
    // the full shots: the name above (vertical) or beside (landscape) the picture, the label under it
    const nameFs = (port ? 56 : 64) * s, nameH = nameFs * 1.32 + 16 * s;
    const shot = PICS.map((p, i) => {
      const P = FULL[i], [bx0, by0, bx1, by1] = p.box, bw = bx1 - bx0, bh = by1 - by0;
      const reg = port ? R(0, top + nameH + 8 * s, w, floor - pillH(s) - 14 * s - (top + nameH + 8 * s)) : R(w * 0.4, top, w * 0.6 - 24 * s, floor - top);
      const sc = Math.min(reg.w / bw, reg.h / bh), cx = reg.x + reg.w / 2, cy = reg.y + reg.h / 2;
      const img = R(cx - (bx0 + bw / 2) * sc, cy - (by0 + bh / 2) * sc, P.iw * sc, P.ih * sc);
      return { img, sc, boxL: cx - (bw / 2) * sc, boxB: cy + (bh / 2) * sc };
    });
    // the two word tiles: one above the other (vertical) or side by side (landscape), each at the same letter height
    const g = 6;
    // (the tiles stop at the 66% line: below it the picture's own words would sit under the captions)
    const t1 = Math.round(h * (port ? 0.38 : 0.42)), fl = floor + 4 * s;
    // and start at the 10% line, so no neighbouring word shows cut at an edge
    const t0 = top - 4 * s;
    const tiles = port ? [R(0, t0, w, t1 - t0), R(0, t1 + g, w, fl - t1 - g)]
      : [R(0, t0, (w - g) / 2, fl - t0), R((w - g) / 2 + g, t0, (w - g) / 2, fl - t0)];
    const focus = port ? [{ x: w / 2, y: (t0 + t1) / 2 + 26 * s }, { x: w / 2, y: (tiles[1].y + floor) / 2 }]
      : tiles.map((t) => ({ x: t.x + t.w / 2, y: (top + floor) / 2 + 20 * s }));
    const letter = (port ? 84 : 62) * s;
    L = { port, s, w, h, top, floor, nameFs, shot, tiles, focus, letter, full: R(0, 0, w, h) };
  };

  // ---------- span 1: words ----------
  const toScreen = (P, r, u, v) => [r.x + (u / P.iw) * r.w, r.y + (v / P.ih) * r.h];
  // the push between shots: shot i enters from the right and leaves to the left
  const offX = (i, t) => { const [a, b] = SHOTS[i], D = L.w + 8; return (1 - sstep(a, a + PUSH, t)) * D - sstep(b, b + PUSH, t) * D; };
  const onAir = (i, t) => t >= SHOTS[i][0] && t <= SHOTS[i][1] + PUSH;

  // a full shot of infographic i at offset dx: picture, name, underlines from tLine, ticks from tTick, label
  const fullShot = (i, dx, t, tLine, tTick, push) => {
    const P = FULL[i], sh = L.shot[i], s = L.s, z = 1 + 0.025 * push;
    const pan = shift(L.full, dx), cx = L.port ? L.w / 2 : L.w * 0.4 + (L.w * 0.6 - 24 * s) / 2, cy = (sh.img.y + sh.img.h / 2);
    const img = shift(R(cx + (sh.img.x - cx) * z, cy + (sh.img.y - cy) * z, sh.img.w * z, sh.img.h * z), dx);
    // only the box is drawn, its edges feathered into the blurred copy; the label sits under it, on the blur
    const [b0, b1, b2, b3] = PICS[i].box, bs = img.w / P.iw;
    P.set(pan, R(img.x + b0 * bs, img.y + b1 * bs, (b2 - b0) * bs, (b3 - b1) * bs), { feather: 26 * s, bgBright: 0.6, sub: PICS[i].box });
    clipTo(pan);
    // underlines, then ticks, one word after another
    const tr = (L.port ? 14 : 13) * s;
    let count = 0;
    for (let k = 0; k < 5; k++) {
      const [x0, y0, x1, y1] = PICS[i].words[k], [ax, ay] = toScreen(P, img, x0, y0), [bx, by] = toScreen(P, img, x1, y1);
      const sw = tLine[0] < 0 ? 1 : sstep(tLine[0] + k * tLine[1], tLine[0] + k * tLine[1] + 0.22, t);
      if (sw > 0) { const ly = Math.round(by + 5 * s) + 0.5; C.strokeStyle = TEAL; C.lineWidth = 3 * s; C.beginPath(); C.moveTo(ax, ly); C.lineTo(lerp(ax, bx, sw), ly); C.stroke(); }
      if (tTick) { const t0 = tTick[0] + k * tTick[1], tk = sstep(t0, t0 + 0.24, t); if (t >= t0 + 0.12) count++; tickDisc(bx + 6 * s + tr, (ay + by) / 2, tr, tk); }
    }
    // the model's name, large on navy, and the tally once the ticks start
    const ta = tTick ? sstep(tTick[0] - 0.1, tTick[0] + 0.15, t) : 0;
    const runs = [{ s: PICS[i].model, px: L.nameFs, col: INK }];
    if (ta > 0) runs.push({ s: `${count}/5`, px: L.nameFs, col: TEAL, a: ta });
    if (L.port) runsPill(runs, sh.boxL + dx, L.top, 1, { pad: 16 * s });
    else runsPill(runs, 40 * s + dx, L.h * 0.3, 1, { pad: 18 * s });
    aiPill(AI_IMG, (L.port ? Math.max(12 * s, sh.boxL) : 40 * s) + dx, L.floor, 1);
    C.restore();
  };

  const drawWords = (t) => {
    const { s, w, h } = L;
    for (const P of allPanels) P.hide();
    // shot 0: the two names, large on clean navy
    if (onAir(0, t)) {
      const dx = offX(0, t); navyGround(shift(L.full, dx));
      const fs = (L.port ? 72 : 80) * s, cx = w / 2 + dx;
      [0, 1].forEach((i) => {
        const a = sstep(W_NAMES[i], W_NAMES[i] + 0.35, t), y = h * (L.port ? 0.3 + 0.16 * i : 0.25 + 0.27 * i), lift = (1 - a) * 16 * s;
        C.save(); C.globalAlpha = a; C.font = font(fs); C.fillStyle = INK; C.textAlign = 'center'; C.textBaseline = 'middle'; C.fillText(PICS[i].model, cx, y + lift); C.restore();
      });
      const la = sstep(W_NAMES[1], W_NAMES[1] + 0.5, t), lw = 120 * s * la;
      C.save(); C.fillStyle = TEAL; C.fillRect(cx - lw / 2, h * (L.port ? 0.38 : 0.385) - 1.5 * s, lw, 3 * s); C.restore();
    }
    if (onAir(1, t)) fullShot(0, offX(1, t), t, W_LINE, null, sstep(SHOTS[1][0], SHOTS[1][1], t));
    if (onAir(2, t)) fullShot(1, offX(2, t), t, W_LINE16, W_TICK16, sstep(SHOTS[2][0], SHOTS[2][1], t));
    if (onAir(3, t)) fullShot(0, offX(3, t), t, [-1, 0], W_TICK02, sstep(SHOTS[3][0], SHOTS[3][1], t));
    if (onAir(4, t)) {
      // the same word from each picture, at one letter height; the second tile arrives on "GPT Image"
      const dx = offX(4, t), k2 = sstep(W_GPT - 0.15, W_GPT + 0.2, t);
      const fl = L.tiles[1].y + L.tiles[1].h; navyGround(R(dx, fl, w, h - fl)); navyGround(R(dx, 0, w, L.tiles[0].y)); // above and below: navy
      [0, 1].forEach((i) => {
        const P = TILE[i], tile = L.tiles[i], f = L.focus[i], [x0, y0, x1, y1] = PICS[i].words[LOUPE_WORD];
        const z = 1 + 0.04 * sstep(SHOTS[4][0], 10.6, t), sc = (L.letter / (y1 - y0)) * z, wc = (x0 + x1) / 2, vc = (y0 + y1) / 2;
        const off = i === 1 ? (1 - k2) * (L.port ? 0 : 0) : 0, a = i === 1 ? k2 : 1;
        if (a <= 0.001) return;
        const ddx = dx + (i === 1 ? (1 - k2) * (L.w - tile.x + 8) : 0);
        const pan = shift(tile, ddx + off), img = R(f.x + ddx - wc * sc, f.y - vc * sc, P.iw * sc, P.ih * sc);
        P.set(pan, img);
        clipTo(pan);
        const runs = [{ s: PICS[i].model, px: 44 * s, col: INK }];
        if (i === 1) runs.push({ s: 'crisper', px: 56 * s, col: AMBER, a: sstep(W_CRISP, W_CRISP + 0.3, t) });
        runsPill(runs, pan.x + 20 * s, Math.max(L.top, pan.y + 16 * s), 1, { pad: 16 * s });
        aiPill(AI_IMG, pan.x + 14 * s, Math.min(pan.y + pan.h, L.floor) - 10 * s, 1);
        C.restore();
      });
    }
  };

  // ---------- span 2: clips ----------
  const frameAt = (c, secs) => Math.floor((((c % secs) + secs) % secs) / secs * 24) % 24;
  // the chart, drawn by code on navy, at horizontal offset dx
  const drawChart = (c, dx) => {
    const { s, w, h, port, top, floor } = L, fr = shift(L.full, dx);
    navyGround(fr);
    C.save(); C.translate(dx, 0);
    const x0 = (port ? 28 : 64) * s, numW = (port ? 150 : 170) * s;
    const nameW = port ? 0 : 300 * s, bx0 = x0 + nameW, maxLen = w - 28 * s - numW - bx0, sc = maxLen / 80;
    // the reference: a still costs 2, set apart above a rule
    const ra = sstep(C_REF, C_REF + 0.35, c), ry = top + 4 * s;
    if (port) runsPill([{ s: 'credits', px: 32 * s, col: INK, a: 0.75 }], x0 - 14 * s, ry, ra, { bg: null }); // landscape: the unit goes on the scale
    const refY = ry + (port ? 64 : 50) * s;
    C.save(); C.globalAlpha = ra; C.font = font(30 * s); C.fillStyle = INK; C.textBaseline = 'middle';
    const refT = 'A still: ', rw = C.measureText(refT).width; C.fillText(refT, x0, refY);
    C.fillStyle = AMBER; C.fillText('2', x0 + rw, refY); const r2 = x0 + rw + measure('2', 30 * s) + 14 * s;
    C.fillRect(port ? r2 : bx0, refY - 9 * s, STILL * sc, 18 * s);
    C.globalAlpha = ra * 0.35; C.fillStyle = INK; C.fillRect(x0, refY + (port ? 34 : 24) * s, w - 2 * x0, 2 * s); C.restore();
    // the four clips
    const rowTop = refY + (port ? 80 : 44) * s, pitch = port ? 120 * s : 74 * s, bh = (port ? 50 : 36) * s;
    // the scale, on "far more": light lines at 0, 20, 40, 60, 80
    const ga = sstep(C_SCALE, C_SCALE + 0.5, c), gy0 = rowTop - 6 * s, gy1 = rowTop + 3 * pitch + (port ? 46 * s : 0) + bh + 8 * s;
    if (ga > 0) {
      C.save(); for (let v = 0; v <= 80; v += 20) {
        const gx = bx0 + v * sc, gk = sstep(C_SCALE + v / 160, C_SCALE + v / 160 + 0.3, c);
        C.globalAlpha = ga * gk * (v ? 0.22 : 0.5); C.fillStyle = INK; C.fillRect(gx - 1, gy0, 2, gy1 - gy0);
        C.globalAlpha = ga * gk * 0.8; C.font = font(24 * s); C.textAlign = 'center'; C.textBaseline = 'top'; C.fillText(String(v), gx, gy1 + 6 * s);
        if (!port && v === 80) { C.textAlign = 'left'; C.fillText('credits', gx + 30 * s, gy1 + 6 * s); }
      } C.restore();
    }
    CLIPS.forEach((cl, j) => {
      const na = sstep(C_ROWS + 0.14 * j, C_ROWS + 0.14 * j + 0.3, c);
      if (na <= 0) return;
      const ny = rowTop + j * pitch, by = port ? ny + 46 * s : ny, col = cl.good ? AMBER : CORAL;
      // when its bar fills: Smoke and Stinger on "Of these four", the mist loop on "worth keeping", the 80 on its words
      const t0 = cl.good ? C_MIST : cl.weak ? C_80 : C_BAD + 0.2 * (j - 1), dur = 0.4; // every bar and its number reach their value within 0.4 s, so no still catches a passing figure
      const k = clamp((c - t0) / dur), e = 1 - Math.pow(1 - k, 2.2), val = cl.cost * e, len = val * sc;
      // the name and its verdict
      const verdA = cl.good ? sstep(C_MIST + 0.5, C_MIST + 0.9, c) : cl.weak ? sstep(C_FAIL, C_FAIL + 0.35, c) : sstep(t0 + 0.45, t0 + 0.8, c);
      C.save(); C.globalAlpha = na; C.font = font(32 * s); C.fillStyle = INK; C.textBaseline = 'middle';
      const nyc = port ? ny + 14 * s : by + bh / 2; C.fillText(cl.name, x0, nyc);
      const nw = C.measureText(cl.name).width;
      C.restore();
      if (port && verdA > 0) {
        C.save(); C.globalAlpha = na * verdA; C.font = font(28 * s); C.fillStyle = col; C.textBaseline = 'middle';
        C.fillText(cl.good ? 'usable' : cl.weak ? 'failed: not usable' : 'not usable', x0 + nw + 16 * s, nyc + 1 * s); C.restore();
      }
      // the empty track, so the row reads before it fills
      C.save(); C.globalAlpha = na * 0.12; C.fillStyle = INK; C.fillRect(bx0, by, maxLen, bh); C.restore();
      if (k > 0) {
        C.save(); C.globalAlpha = na;
        if (cl.weak) {
          C.fillStyle = 'rgba(255,107,94,0.16)'; C.fillRect(bx0, by, len, bh);
          C.strokeStyle = CORAL; C.lineWidth = 3 * s; C.setLineDash([12 * s, 8 * s]); C.strokeRect(bx0 + 1.5, by + 1.5, Math.max(0, len - 3), bh - 3); C.setLineDash([]);
          const wa = sstep(C_WEAK, C_WEAK + 0.4, c); C.globalAlpha = na * wa; C.font = font(28 * s); C.fillStyle = CORAL; C.textBaseline = 'middle'; C.fillText('from a weak still', bx0 + 18 * s, by + bh / 2 + 1);
        } else { C.fillStyle = col; C.fillRect(bx0, by, Math.max(len, 2), bh); }
        C.globalAlpha = na; C.font = font((port ? 56 : 48) * s); C.fillStyle = col; C.textBaseline = 'middle'; C.fontVariantNumeric = 'tabular-nums';
        C.fillText(k >= 1 ? cl.text : String(Math.floor(val)), bx0 + len + 14 * s, by + bh / 2 + 3 * s);
        C.restore();
        if (cl.good) amberTick(bx0 + len + measure(cl.text, (port ? 56 : 48) * s) + 58 * s, by + bh / 2, 40 * s, sstep(C_MIST + 0.45, C_MIST + 0.95, c));
      }
      if (!port && verdA > 0) { // landscape: the verdict under the name
        C.save(); C.globalAlpha = na * verdA; C.font = font(28 * s); C.fillStyle = col; C.textBaseline = 'middle';
        C.fillText(cl.good ? 'usable' : cl.weak ? 'failed: not usable' : 'not usable', x0, by + bh / 2 + 26 * s); C.restore();
      }
    });
    if (port) codePill(x0 - 12 * s, floor, ra);
    else { const cw = measure(CODE, 28 * s) + 28 * s; codePill(w - 28 * s - cw, top + 4 * s + pillH(), ra); } // landscape: top right, clear of the rows
    C.restore();
  };

  const drawClips = (c) => {
    const { s, w, h, port, top, floor } = L, D = w + 8;
    for (const P of allPanels) P.hide();
    // the mist loop: pushed in from the right on "a slow mist loop", pushed out again before "The eighty-credit one"
    const kin = sstep(C_OUT, C_OUT + PUSH, c), kout = sstep(C_BACK, C_BACK + PUSH, c);
    const mistDx = (1 - kin) * D - kout * D;
    if (kin > 0 && kout < 1) {
      const pan = shift(L.full, mistDx), u = sstep(C_OUT, C_BACK + PUSH, c);
      PM.set(pan, shift(cover(480, 270, L.full, 1.03 + 0.04 * u, port ? lerp(0.38, 0.58, u) : 0.5, 0.5), mistDx), { frame: frameAt(c - C_OUT, CLIPS[0].secs) });
      clipTo(pan);
      const r1 = runsPill([{ s: 'Mist loop', px: 40 * s, col: INK }, { s: 'usable', px: 30 * s, col: AMBER }], pan.x + 24 * s, top, 1, { pad: 16 * s });
      runsPill([{ s: '14.5', px: 88 * s, col: AMBER }, { s: 'credits', px: 40 * s, col: INK }], pan.x + 24 * s, r1.y + r1.h + 10 * s, 1, { pad: 18 * s });
      const tx = pan.x + w - 76 * s, ty = top + 44 * s;
      C.beginPath(); C.arc(tx, ty, 42 * s, 0, 6.283); C.fillStyle = PILL_BG; C.fill(); amberTick(tx + 2 * s, ty + 2 * s, 46 * s, sstep(C_OUT + 0.3, C_OUT + 0.8, c));
      aiPill(AI_VID, pan.x + 14 * s, floor, 1);
      C.restore();
    }
    // the chart: on screen before and after; it moves with the pushes, never fades over the picture
    if (kin < 1) drawChart(c, -kin * D);
    else if (kout > 0) drawChart(c, (1 - kout) * D);
  };

  const render = (time, w, h) => {
    let t = clamp(time, 0, meta.seconds);
    if (reduced) t = t < C0 ? 9.6 : 20.6;
    if (w !== W || h !== H) {
      W = w; H = h; renderer.setSize(w, h, false); uCanvas.value.set(w, h); hudCv.width = w; hudCv.height = h; hudTex.dispose(); layout(w, h);
    }
    C.setTransform(1, 0, 0, 1, 0, 0); C.clearRect(0, 0, w, h); C.globalAlpha = 1;
    if (t < C0) drawWords(t); else drawClips(t - C0);
    hudTex.needsUpdate = true;
    renderer.clear(); renderer.render(scene, cam);
  };
  const dispose = () => { for (const x of trash) x.dispose(); renderer.dispose(); };
  return { render, dispose };
}
