// The Higgsfield showreel, v0.5, vertical first: beats 6 and 7 in one component, full frame (Dinis Cruz, 3 Dec 2026:
// "you're not using the full screen"). Timed to the voice at natural speed (film lead, 3 Dec 2026). Two spans:
// [0, 10.6] words. SR-02 fills the canvas, then SR-16 slides in and fills it, each with its model's name large on it.
// Then the canvas splits edge to edge into the two pictures (side by side, full height, in both cuts); a teal check runs
// down the five words in both at once, a tick beside each and a tally to 5/5. Then a large teal loupe on "Treatment" in
// each reads across the word at the same letter height, and "crisper" lands, amber, by GPT Image.
// [10.6, 21.0] clips. The mist loop plays over the whole canvas with its cost, 14.5 credits, and its amber tick. The three
// failed clips split the canvas edge to edge (bands in the vertical cut, columns in landscape), playing, and each takes
// the wall's not-usable state. Then the cost chart is drawn at full width over the darkened mist: every bar grows from zero
// at the same speed, so the 80, started from a weak still, keeps growing long after the still's 2 has stopped.
// Content, numbers, checks and labels from lab/hf4-words and lab/hf2-clips; layouts new. The generated pictures are never
// retouched: code lays words, ticks, rings and strokes over them, and greys a failed clip. Design: higgsfield-showreel/
// design.md. Words stay out of 70% to 100% of the height and, in the vertical cut, out of the right-hand 12%.
// A lab scene component (see ../harness.js). render(t) is a pure function of t. Apache-2.0.
export const meta = {
  id: 'hf6-words-clips',
  title: 'Higgsfield: words and clips, full frame (v0.5)',
  beat: 'Two image models spelled the same five steps right; GPT Image was crisper. Clips cost far more: of four, one was worth keeping, and the 80-credit one failed from a weak start.',
  seconds: 21,
  spans: { words: [0, 10.6], clips: [10.6, 21] },
  sources: [
    { title: 'Higgsfield ledger (higgsfield.c): SR-02, SR-16', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' },
    { title: 'Higgsfield ledger (higgsfield.c): T3, SR-05, SR-06, SR-08', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' },
  ],
};

const INK = '#f4f1e8', NAVY = '#0b1420', AMBER = '#ffc857', TEAL = '#5fd0c5', CORAL = '#ff6b5e';
const PILL_BG = 'rgba(11,20,32,0.8)';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const AI_IMG = 'Image made by AI', AI_VID = 'Video made by AI', CODE = 'Drawn by code', WEAK = 'started from a weak still';

// words: the two pictures, each step's word as a box [x0, y0, x1, y1] in the picture's pixels (from hf4-words);
// focus = the picture columns that must show in a vertical half (the words and their ticks)
const PICS = [
  { file: 'sr02-infographic.webp', model: 'Nano Banana 2', focus: [104, 1004],
    words: [[146, 647, 242, 679], [433, 649, 646, 679], [848, 648, 924, 679], [294, 1074, 424, 1106], [631, 1060, 813, 1133]] },
  { file: 'sr16-infographic.webp', model: 'GPT Image', focus: [372, 968],
    words: [[479, 255, 655, 310], [463, 498, 835, 549], [478, 729, 625, 783], [472, 949, 706, 1003], [397, 1186, 906, 1238]] },
];
const LOUPE_WORD = 1; // "Treatment"
// clips (sheets 6 x 4, 24 frames of 480 x 270); costs in credits from the ledger
const CLIPS = [
  { file: 't3-mist-sheet-480.webp', name: 'Mist loop', cost: 14.5, text: '14.5', secs: 5.2 },
  { file: 'sr06-sheet-480.webp', name: 'Loop', cost: 14, text: '14', secs: 8.0 },
  { file: 'sr08-sheet-480.webp', name: 'Stinger', cost: 18, text: '18', secs: 2.04 },
  { file: 'sr05-sheet-480.webp', name: 'Moving plate', cost: 80, text: '80', secs: 5.04, weak: true },
];
const BARS = [{ name: 'Still', cost: 2, text: '2', good: true }, { ...CLIPS[0], good: true }, CLIPS[1], CLIPS[2], CLIPS[3]];

// timings, seconds from each span's start
const W_SWAP = [1.75, 2.3], W_SPLIT = [3.95, 4.65], W_CHECK = 4.8, W_STEP = 0.42, W_LOUPE = [7.55, 7.95], W_PAN = [8.1, 9.9], W_CRISP = 7.9;
const C0 = 10.6, C_COST = 0.45, C_TICK = 2.4, C_BANDS = 3.2, C_BAD = [3.75, 4.1, 4.45], C_CHART = 5.9, C_GROW = 6.9, RATE = 50, C_WEAK = 8.5;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lerp = (a, b, k) => a + (b - a) * k;
const R = (x, y, w, h) => ({ x, y, w, h });
const lerpR = (a, b, k) => R(lerp(a.x, b.x, k), lerp(a.y, b.y, k), lerp(a.w, b.w, k), lerp(a.h, b.h, k));
const shift = (r, dx, dy = 0) => R(r.x + dx, r.y + dy, r.w, r.h);
// a picture iw x ih scaled to cover a rect; ax, ay pick which part shows (0 = left/top, 1 = right/bottom)
const cover = (iw, ih, p, zoom = 1, ax = 0.5, ay = 0.5) => { const s = Math.max(p.w / iw, p.h / ih) * zoom, w = iw * s, h = ih * s; return R(p.x + (p.w - w) * ax, p.y + (p.h - h) * ay, w, h); };

// one panel: a rect of the canvas, filled by a picture placed at uImg (any size, may overrun); where the picture does not
// reach, a blurred, darkened copy of itself covers the panel, so no navy shows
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
  const imgs = await Promise.all([...PICS, ...CLIPS].map((p) => loadImg(url(p.file))));
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1);
  const trash = [], keep = (x) => { trash.push(x); return x; };
  const quad = keep(new THREE.PlaneGeometry(1, 1));
  const uCanvas = { value: new THREE.Vector2(1280, 720) };

  const panels = imgs.map((img, i) => {
    const tx = keep(new THREE.Texture(img)); tx.colorSpace = THREE.NoColorSpace; tx.minFilter = THREE.LinearMipmapLinearFilter; tx.generateMipmaps = true; tx.anisotropy = 4; tx.needsUpdate = true;
    const sheet = i >= PICS.length;
    const u = { map: { value: tx }, uCanvas, uPanel: { value: new THREE.Vector4() }, uImg: { value: new THREE.Vector4() }, uBg: { value: new THREE.Vector4() },
      uSub: { value: new THREE.Vector4(0, 0, 1, 1) }, uSat: { value: 1 }, uBright: { value: 1 }, uAlpha: { value: 1 }, uFeather: { value: 1 }, uBgBright: { value: 0.4 } };
    const m = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS, transparent: true, depthTest: false, depthWrite: false })));
    m.frustumCulled = false; m.renderOrder = i; m.visible = false; scene.add(m);
    const iw = sheet ? 480 : img.naturalWidth, ih = sheet ? 270 : img.naturalHeight;
    // panel rect, picture rect, background rect; frame of a sheet; grade
    const set = (panel, im, { bg = null, frame = -1, sat = 1, bright = 1, alpha = 1, feather = 1, bgBright = 0.4 } = {}) => {
      m.visible = alpha > 0.001 && panel.w > 0.5 && panel.x < W && panel.x + panel.w > 0;
      u.uPanel.value.set(panel.x, panel.y, panel.w, panel.h); u.uImg.value.set(im.x, im.y, im.w, im.h);
      const b = bg || cover(iw, ih, panel); u.uBg.value.set(b.x, b.y, b.w, b.h);
      if (frame >= 0) { const c = frame % 6, r = Math.floor(frame / 6), hx = 0.5 / 2880, hy = 0.5 / 1080; u.uSub.value.set(c / 6 + hx, 1 - (r + 1) / 4 + hy, 1 / 6 - 2 * hx, 1 / 4 - 2 * hy); }
      u.uSat.value = sat; u.uBright.value = bright; u.uAlpha.value = alpha; u.uFeather.value = feather; u.uBgBright.value = bgBright;
    };
    return { img, iw, ih, set, hide: () => { m.visible = false; } };
  });
  const [P02, P16, PM, ...PBAD] = panels;

  // every word and code-drawn mark: one 2D canvas over the pictures (premultiplied)
  const hudCv = document.createElement('canvas'), C = hudCv.getContext('2d'), hudTex = keep(new THREE.CanvasTexture(hudCv));
  hudTex.minFilter = THREE.LinearFilter; hudTex.generateMipmaps = false; hudTex.premultiplyAlpha = true;
  const hud = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: hudTex } },
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: 'varying vec2 v; void main(){ v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 v; void main(){ gl_FragColor = texture2D(map, v); }' })));
  hud.frustumCulled = false; hud.renderOrder = 50; scene.add(hud);

  let W = 0, H = 0, L = null;

  // ---------- drawing helpers ----------
  const rrect = (x, y, w, h, r) => { C.beginPath(); C.moveTo(x + r, y); C.arcTo(x + w, y, x + w, y + h, r); C.arcTo(x + w, y + h, x, y + h, r); C.arcTo(x, y + h, x, y, r); C.arcTo(x, y, x + w, y, r); C.closePath(); };
  const font = (px, wt = 600) => `${wt} ${Math.round(px)}px ${FONT}`;
  const measure = (s, px, wt = 600) => { C.font = font(px, wt); return C.measureText(s).width; };
  // a navy 80% pill holding runs of text on one line: [{ s, px, col }]; (x, y) top left; returns its rect
  const runsPill = (runs, x, y, a, { pad = 14, align = 'left' } = {}) => {
    const px = Math.max(...runs.map((r) => r.px)), gap = px * 0.32, ws = runs.map((r) => measure(r.s, r.px, r.wt));
    const tw = ws.reduce((p, q) => p + q, 0) + gap * (runs.length - 1), ph = px * 1.32 + pad * 0.9, pw = tw + 2 * pad, x0 = align === 'right' ? x - pw : x;
    if (a > 0.002) {
      C.save(); C.globalAlpha = a; rrect(x0, y, pw, ph, Math.min(ph / 2, 14 * L.s)); C.fillStyle = PILL_BG; C.fill();
      let cx = x0 + pad; C.textBaseline = 'alphabetic';
      runs.forEach((r, i) => { C.font = font(r.px, r.wt); C.fillStyle = r.col; C.globalAlpha = a * (r.a ?? 1); C.fillText(r.s, cx, y + ph / 2 + px * 0.36); cx += ws[i] + gap; });
      C.restore();
    }
    return R(x0, y, pw, ph);
  };
  // design.md section 3: "Image/Video made by AI", solid ink pill, navy words, 28 px, bottom left inside the tile,
  // lifted above the 70% line where the tile runs under the captions
  const aiPill = (text, panel, a) => {
    if (a <= 0.002) return; const s = L.s, fs = 28 * s, ph = Math.round(fs * 1.5), pw = measure(text, fs) + fs * 1.0;
    const x = Math.max(0, panel.x) + 12 * s, yb = Math.min(panel.y + panel.h, L.wordFloor) - 12 * s;
    C.save(); C.globalAlpha = a; rrect(x, yb - ph, pw, ph, ph / 2); C.fillStyle = INK; C.fill();
    C.font = font(fs); C.fillStyle = NAVY; C.textBaseline = 'middle'; C.fillText(text, x + fs * 0.5, yb - ph / 2 + fs * 0.05); C.restore();
  };
  const codePill = (x, y, a) => { // "Drawn by code": teal outline pill, teal words
    if (a <= 0.002) return; const s = L.s, fs = 28 * s, ph = Math.round(fs * 1.5), pw = measure(CODE, fs) + fs;
    C.save(); C.globalAlpha = a; rrect(x, y, pw, ph, ph / 2); C.fillStyle = PILL_BG; C.fill(); C.strokeStyle = TEAL; C.lineWidth = 2; C.stroke();
    C.font = font(fs); C.fillStyle = TEAL; C.textBaseline = 'middle'; C.fillText(CODE, x + fs * 0.5, y + ph / 2 + fs * 0.05); C.restore();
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

  // ---------- layout ----------
  const layout = (w, h) => {
    const port = h > w, s = Math.min(w, h) / 720, g = 4;
    const full = R(0, 0, w, h), wordFloor = h * 0.69, wordRight = port ? w * 0.88 : w - 24 * s;
    const halfW = (w - g) / 2, halves = [R(0, 0, halfW, h), R(halfW + g, 0, halfW, h)];
    // the split: landscape, each picture at full height in its half; vertical, each picture as wide as its words need,
    // the words' middle at 36% of the height
    const split = PICS.map((p, i) => {
      const P = panels[i], hf = halves[i];
      if (!port) { const sc = h / P.ih; return R(hf.x + (hf.w - P.iw * sc) / 2, 0, P.iw * sc, h); }
      const [f0, f1] = p.focus, sc = hf.w / (f1 - f0), wc = (p.words[0][1] + p.words[4][3]) / 2;
      return R(hf.x - f0 * sc, h * 0.33 - wc * sc, P.iw * sc, P.ih * sc);
    });
    // the loupes, after the check: vertical, over the lower words; landscape, over the title, above "Treatment"
    const loupeR = (port ? 115 : 116) * s;
    const loupe = port ? [{ x: halves[0].x + halves[0].w / 2, y: h * 0.5 }, { x: halves[1].x + 140 * s, y: h * 0.5 }]
      : [{ x: halves[0].x + halves[0].w * 0.72, y: 152 * s }, { x: halves[1].x + halves[1].w * 0.72, y: 140 * s }];
    // clips: three bands (vertical) or three columns (landscape), edge to edge with 4 px gutters
    let bands;
    if (port) { const h1 = Math.round(h * 0.28); bands = [R(0, 0, w, h1), R(0, h1 + g, w, h1), R(0, 2 * (h1 + g), w, h - 2 * (h1 + g))]; }
    else { const cw = (w - 2 * g) / 3; bands = [0, 1, 2].map((i) => R(i * (cw + g), 0, cw, h)); }
    L = { port, s, w, h, full, halves, split, loupe, loupeR, bands, wordFloor, wordRight };
  };

  // ---------- span 1: words ----------
  const solo = (P, t0, t1, t) => { // a picture alone on the canvas, moving slowly over the words
    const u = sstep(t0, t1, t);
    if (L.port) return cover(P.iw, P.ih, L.full, 1.0 + 0.05 * u, lerp(0.22, 0.72, u), 0.5);
    // landscape: the whole picture at full height, pushing in slowly; its own blurred copy fills the sides
    const sc = (L.h / P.ih) * (1 + 0.06 * u), pw = P.iw * sc, ph = P.ih * sc; return R((L.w - pw) / 2, (L.h - ph) * 0.35, pw, ph);
  };
  const toScreen = (P, r, u, v) => [r.x + (u / P.iw) * r.w, r.y + (v / P.ih) * r.h];

  const drawWords = (t) => {
    const { s, w, full, halves, split } = L;
    const k1 = sstep(W_SWAP[0], W_SWAP[1], t), k2 = sstep(W_SPLIT[0], W_SPLIT[1], t), D = w + 4;
    // where each picture is: panel and picture rects
    const a02 = 1;
    let pan02, img02, pan16, img16;
    if (k2 <= 0) {
      pan02 = shift(full, -k1 * D); img02 = shift(solo(P02, 0, W_SWAP[1], t), -k1 * D);
      pan16 = shift(full, (1 - k1) * D); img16 = shift(solo(P16, W_SWAP[0], W_SPLIT[0] + 0.3, t), (1 - k1) * D);
    } else {
      const off = -(1 - k2) * (halves[0].w + 4);
      pan02 = shift(halves[0], off); img02 = shift(split[0], off);
      pan16 = lerpR(full, halves[1], k2); img16 = lerpR(solo(P16, W_SWAP[0], W_SPLIT[0] + 0.3, t), split[1], k2);
    }
    const fe = 28 * s;
    P02.set(pan02, img02, { alpha: a02, feather: fe, bgBright: 0.5 }); if (k1 > 0) P16.set(pan16, img16, { feather: fe, bgBright: 0.5 }); else P16.hide();
    const placed = [{ pan: pan02, img: img02 }, { pan: pan16, img: img16 }];

    // the model's name, large on its picture while it has the canvas
    const bigA = 1 - sstep(W_SPLIT[0], W_SPLIT[0] + 0.3, t);
    placed.forEach((pl, i) => {
      if (i === 1 && k1 <= 0) return;
      const na = bigA * (i === 0 ? 1 : sstep(W_SWAP[0] + 0.2, W_SWAP[1], t));
      clipTo(pl.pan);
      if (na > 0.002) { const gr = C.createLinearGradient(0, 0, 0, 190 * L.s); gr.addColorStop(0, 'rgba(11,20,32,0.92)'); gr.addColorStop(1, 'rgba(11,20,32,0)');
        C.globalAlpha = na; C.fillStyle = gr; C.fillRect(pl.pan.x, 0, pl.pan.w, 190 * L.s); C.globalAlpha = 1; }
      runsPill([{ s: PICS[i].model, px: (L.port ? 64 : 72) * s, col: INK }], pl.pan.x + 24 * s, 28 * s, na, { pad: 20 * s }); C.restore();
    });

    // the check: down the five words in both pictures at once
    const done = (k) => t >= W_CHECK + k * W_STEP + 0.3;
    const count = [0, 1, 2, 3, 4].filter(done).length, ta = sstep(W_SPLIT[1] - 0.3, W_SPLIT[1], t);
    const tr = (L.port ? 13 : 15) * s;
    for (let k = 0; k < 5 && k2 > 0; k++) {
      const t0 = W_CHECK + k * W_STEP, sw = sstep(t0, t0 + 0.24, t), tk = sstep(t0 + 0.18, t0 + 0.42, t);
      if (sw <= 0) continue;
      placed.forEach((pl, i) => {
        const P = panels[i], [x0, y0, x1, y1] = PICS[i].words[k], [ax, ay] = toScreen(P, pl.img, x0, y0), [bx, by] = toScreen(P, pl.img, x1, y1);
        clipTo(pl.pan);
        const ly = Math.round(by + 4 * s) + 0.5, settle = 1 - 0.55 * sstep(t0 + 0.6, t0 + 1.0, t);
        C.strokeStyle = TEAL; C.lineWidth = 2.5; C.globalAlpha = settle; C.beginPath(); C.moveTo(ax, ly); C.lineTo(lerp(ax, bx, sw), ly); C.stroke(); C.globalAlpha = 1;
        tickDisc(bx + 5 * s + tr, (ay + by) / 2, tr, tk); C.restore();
      });
    }

    // the loupes: the same word in both pictures, enlarged to the same letter height, read from left to right
    const la = sstep(W_LOUPE[0], W_LOUPE[1], t), pan = sstep(W_PAN[0], W_PAN[1], t), RR = L.loupeR;
    if (la > 0) placed.forEach((pl, i) => {
      const P = panels[i], r = pl.img, [x0, y0, x1, y1] = PICS[i].words[LOUPE_WORD], c = L.loupe[i];
      const zs = (0.5 * RR) / (y1 - y0), half = RR / zs, wc = x1 - x0 > 2 * half * 0.9 ? lerp(x0 + half * 0.8, x1 - half * 0.8, pan) : (x0 + x1) / 2, vc = (y0 + y1) / 2;
      const [qx0, qy0] = toScreen(P, r, wc - half, vc - half), [qx1, qy1] = toScreen(P, r, wc + half, vc + half);
      const sx = (qx0 + qx1) / 2, sy = (qy0 + qy1) / 2, qh = (qx1 - qx0) / 2, Rg = RR * (0.6 + 0.4 * la);
      C.save(); C.globalAlpha = la; C.strokeStyle = TEAL; C.lineWidth = 2;
      C.strokeRect(Math.round(qx0) + 0.5, Math.round(qy0) + 0.5, Math.round(qx1 - qx0), Math.round(qy1 - qy0));
      const ang = Math.atan2(c.y - sy, c.x - sx), nx = -Math.sin(ang), ny = Math.cos(ang), e = Math.SQRT2 * qh * 0.72;
      C.globalAlpha = la * 0.7; C.lineWidth = 2;
      C.beginPath(); C.moveTo(sx + nx * e, sy + ny * e); C.lineTo(c.x + nx * Rg, c.y + ny * Rg); C.moveTo(sx - nx * e, sy - ny * e); C.lineTo(c.x - nx * Rg, c.y - ny * Rg); C.stroke();
      C.restore();
      C.save(); C.globalAlpha = la; C.beginPath(); C.arc(c.x, c.y, Rg, 0, 6.283); C.clip();
      C.fillStyle = NAVY; C.fillRect(c.x - RR, c.y - RR, 2 * RR, 2 * RR); C.imageSmoothingEnabled = true; C.imageSmoothingQuality = 'high';
      C.drawImage(P.img, wc - half, vc - half, 2 * half, 2 * half, c.x - RR, c.y - RR, 2 * RR, 2 * RR); C.restore();
      C.save(); C.globalAlpha = la; C.strokeStyle = TEAL; C.lineWidth = 4 * s; C.beginPath(); C.arc(c.x, c.y, Rg, 0, 6.283); C.stroke(); C.restore();
    });

    // vertical cut: during the check the tally stands large in the open lower half of each picture
    const bigT = L.port ? ta * (1 - la) : 0, smallT = L.port ? la : ta;
    if (bigT > 0.002) placed.forEach((pl) => {
      const fs = 68 * s, tw = measure(`${count}/5`, fs), cx = pl.pan.x + Math.min(pl.pan.w, L.wordRight - pl.pan.x) / 2;
      runsPill([{ s: `${count}/5`, px: fs, col: TEAL }], cx - tw / 2 - 20 * s, L.h * 0.565, bigT, { pad: 20 * s });
    });
    // after the split: each half's nameplate (name, tally, verdict) and its label
    placed.forEach((pl, i) => {
      if (i === 1 && k1 <= 0) return;
      const fs = (L.port ? 30 : 32) * s, x = pl.pan.x + 14 * s, y = 14 * s;
      clipTo(pl.pan);
      const runs = [{ s: PICS[i].model, px: fs, col: INK }, { s: `${count}/5`, px: 56 * s, col: TEAL, a: smallT / Math.max(ta, 1e-3) }];
      const crispA = sstep(W_CRISP, W_CRISP + 0.35, t);
      if (L.port) { // one compact line in a narrow half; the verdict goes under GPT Image's loupe
        runs[0].px = 28 * s; runs[1].px = 44 * s; runsPill(runs, x, y, ta);
        if (i === 1 && crispA > 0) { const c = L.loupe[1], cw = measure('crisper', 44 * s); runsPill([{ s: 'crisper', px: 44 * s, col: AMBER }], c.x - cw / 2 - 14 * s, c.y + L.loupeR + 8 * s, crispA); }
      } else { if (i === 1) runs.push({ s: 'crisper', px: 48 * s, col: AMBER, a: crispA }); runsPill(runs, x, y, ta); }
      aiPill(AI_IMG, pl.pan, i === 0 ? a02 : 1);
      C.restore();
    });
  };

  // ---------- span 2: clips ----------
  const frameAt = (c, secs) => Math.floor((((c % secs) + secs) % secs) / secs * 24) % 24;
  const drawClips = (c) => {
    const { s, w, h, full, bands, port } = L;
    const kC = sstep(C_CHART, C_CHART + 0.5, c);
    // the mist loop: always the whole canvas, darkened under the chart
    const mistImg = cover(480, 270, full, 1.04 + 0.03 * sstep(0, 10.4, c), port ? lerp(0.35, 0.6, sstep(0, 10.4, c)) : 0.5, 0.5);
    PM.set(full, mistImg, { frame: frameAt(c, CLIPS[0].secs), bright: lerp(1, 0.46, kC), alpha: 1 });
    // the three failed clips
    const bandsIn = [0, 1, 2].map((i) => sstep(C_BANDS + 0.14 * i, C_BANDS + 0.14 * i + 0.6, c));
    const bandsA = 1 - sstep(C_CHART, C_CHART + 0.45, c);
    PBAD.forEach((P, i) => {
      if (bandsIn[i] <= 0 || bandsA <= 0) { P.hide(); return; }
      const b = shift(bands[i], (1 - bandsIn[i]) * (w - bands[i].x + 8)), bad = sstep(C_BAD[i], C_BAD[i] + 0.45, c);
      const im = cover(480, 270, b, 1.0 + 0.04 * sstep(C_BANDS, C_CHART, c));
      P.set(b, im, { frame: frameAt(c - C_BANDS, CLIPS[i + 1].secs), sat: lerp(1, 0.25, bad), bright: lerp(1, 0.62, bad), alpha: bandsA });
    });

    // the mist loop alone: its name, its cost and the amber tick
    const soloA = 1 - sstep(C_BANDS - 0.25, C_BANDS + 0.15, c);
    if (soloA > 0) {
      C.save(); C.globalAlpha = soloA; C.strokeStyle = AMBER; C.lineWidth = 2; C.strokeRect(1, 1, w - 2, h - 2); C.restore();
      const ca = soloA * sstep(C_COST, C_COST + 0.4, c);
      const r1 = runsPill([{ s: 'Mist loop', px: 36 * s, col: INK }], 24 * s, 28 * s, ca, { pad: 16 * s });
      runsPill([{ s: '14.5', px: 88 * s, col: AMBER }, { s: 'credits', px: 40 * s, col: INK }], 24 * s, r1.y + r1.h + 8 * s, ca, { pad: 18 * s });
      const tk = sstep(C_TICK, C_TICK + 0.5, c), tx = port ? L.wordRight - 60 * s : w - 70 * s, ty = 66 * s;
      if (tk > 0) { C.save(); C.globalAlpha = soloA; C.beginPath(); C.arc(tx, ty, 42 * s, 0, 6.283); C.fillStyle = PILL_BG; C.fill(); C.restore(); C.save(); C.globalAlpha = soloA; amberTick(tx + 2 * s, ty + 2 * s, 46 * s, tk); C.restore(); }
    }

    // each failed band: playing, then greyed, a coral stroke across its top-right corner, "not usable"
    PBAD.forEach((P, i) => {
      if (bandsIn[i] <= 0 || bandsA <= 0) return;
      const cl = CLIPS[i + 1], b = shift(bands[i], (1 - bandsIn[i]) * (w - bands[i].x + 8)), bad = sstep(C_BAD[i], C_BAD[i] + 0.45, c);
      clipTo(b); C.globalAlpha = bandsA;
      if (bad > 0) { // the stroke, drawn in
        const sz = Math.min(b.w, b.h) * 0.42, k = sstep(C_BAD[i], C_BAD[i] + 0.5, c), right = port ? Math.min(b.x + b.w, L.wordRight + 40 * s) : b.x + b.w;
        C.strokeStyle = CORAL; C.lineWidth = Math.max(5, 10 * s); C.beginPath(); C.moveTo(right - sz, b.y); C.lineTo(right - sz + sz * k, b.y + sz * k); C.stroke();
      }
      const costCol = bad > 0.5 ? CORAL : INK;
      const r1 = runsPill([{ s: cl.name, px: 32 * s, col: INK }, { s: cl.text, px: 56 * s, col: costCol }], b.x + 14 * s, b.y + 14 * s, bandsA);
      const nu = bandsA * sstep(C_BAD[i] + 0.25, C_BAD[i] + 0.6, c);
      let r2 = r1;
      if (nu > 0 || cl.weak) r2 = port ? runsPill([{ s: 'not usable', px: 30 * s, col: INK }], r1.x + r1.w + 8 * s, r1.y + (r1.h - (30 * s * 1.32 + 12.6 * s)) / 2, nu)
        : runsPill([{ s: 'not usable', px: 30 * s, col: INK }], b.x + 14 * s, r1.y + r1.h + 8 * s, nu);
      aiPill(AI_VID, b, bandsA);
      C.restore();
    });

    // the chart at full width over the darkened mist: one scale, every bar at the same speed
    const ca = sstep(C_CHART + 0.3, C_CHART + 0.7, c);
    if (ca > 0) {
      const hdr = runsPill([{ s: 'credits', px: 32 * s, col: INK }], 24 * s, 22 * s, ca);
      C.save(); C.globalAlpha = ca; codePill(hdr.x + hdr.w + 12 * s, hdr.y + (hdr.h - 42 * s) / 2, 1); C.restore();
      const numW = 120 * s;
      let rows;
      if (port) { const top = 124 * s, pitch = 138 * s; rows = BARS.map((b, j) => ({ name: [24 * s, top + j * pitch], bar: [24 * s, top + j * pitch + 50 * s, 60 * s] })); }
      else { const top = 84 * s, pitch = 72 * s; rows = BARS.map((b, j) => ({ name: [48 * s, top + j * pitch + 30 * s], bar: [290 * s, top + j * pitch + 6 * s, 50 * s] })); }
      const x0 = rows[0].bar[0], maxLen = L.wordRight - x0 - numW, scale = maxLen / 80;
      // the axis
      C.save(); C.globalAlpha = 0.5 * ca; C.strokeStyle = INK; C.lineWidth = 2; C.beginPath(); C.moveTo(x0, rows[0].bar[1] - 8 * s); C.lineTo(x0, rows[4].bar[1] + rows[4].bar[2] + 8 * s); C.stroke(); C.restore();
      BARS.forEach((b, j) => {
        const rw = rows[j], col = b.good ? AMBER : CORAL;
        C.save(); C.globalAlpha = ca; C.font = font(32 * s); C.fillStyle = INK; C.textBaseline = port ? 'top' : 'middle';
        C.shadowColor = 'rgba(11,20,32,0.9)'; C.shadowBlur = 8 * s; C.fillText(b.name, rw.name[0], port ? rw.name[1] : rw.name[1]); C.restore();
        const dur = Math.max(0.3, b.cost / RATE), k = clamp((c - C_GROW) / dur), e = 1 - Math.pow(1 - k, 2.2), val = b.cost * e, len = val * scale;
        if (k <= 0) return;
        const [bx, by, bh] = rw.bar;
        C.save(); C.globalAlpha = ca;
        if (b.weak) {
          C.fillStyle = 'rgba(11,20,32,0.7)'; C.fillRect(bx, by, len, bh);
          C.strokeStyle = CORAL; C.lineWidth = 3; C.setLineDash([12, 8]); C.strokeRect(bx + 1.5, by + 1.5, Math.max(0, len - 3), bh - 3); C.setLineDash([]);
          const wa = sstep(C_WEAK, C_WEAK + 0.4, c); C.globalAlpha = ca * wa; C.font = font(30 * s); C.fillStyle = CORAL; C.textBaseline = 'middle'; C.fillText(WEAK, bx + 18 * s, by + bh / 2 + 1);
        } else { C.fillStyle = col; C.fillRect(bx, by, Math.max(len, 2), bh); }
        C.globalAlpha = ca; C.font = font(56 * s); C.fillStyle = col; C.textBaseline = 'middle'; C.shadowColor = 'rgba(11,20,32,0.9)'; C.shadowBlur = 8 * s;
        C.fillText(k >= 1 ? b.text : String(Math.floor(val)), bx + len + 14 * s, by + bh / 2 + 3 * s);
        C.restore();
      });
    }
    aiPill(AI_VID, full, Math.max(1 - sstep(C_BANDS, C_BANDS + 0.4, c), kC));
  };

  const render = (time, w, h) => {
    let t = clamp(time, 0, meta.seconds);
    if (reduced) t = t < C0 ? 9.6 : 20.6;
    if (w !== W || h !== H) {
      W = w; H = h; renderer.setSize(w, h, false); uCanvas.value.set(w, h); hudCv.width = w; hudCv.height = h; hudTex.dispose(); layout(w, h);
    }
    C.setTransform(1, 0, 0, 1, 0, 0); C.clearRect(0, 0, w, h); C.globalAlpha = 1;
    if (t < C0) { for (const P of [PM, ...PBAD]) P.hide(); drawWords(t); }
    else { P02.hide(); P16.hide(); drawClips(t - C0); }
    hudTex.needsUpdate = true;
    renderer.clear(); renderer.render(scene, cam);
  };
  const dispose = () => { for (const x of trash) x.dispose(); renderer.dispose(); };
  return { render, dispose };
}
