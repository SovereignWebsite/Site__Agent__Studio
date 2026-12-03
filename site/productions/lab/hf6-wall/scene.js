// The wall, v0.5, full frame: the opening, the wall and the close of the Higgsfield showreel, as one 29.9 second
// component the film plays in three spans, timed to the voice at natural speed (film lead, 3 Dec 2026; retimed to the
// story editor's new lines the same day: open [0,13.15], wall [13.15,17.65], close [17.65,29.9]).
// [0,13.15] "open": the canvas split edge to edge, the 2 credit still (t1-2-plate) on one half, the failed clip SR-05
// playing on the other. The question first, in large words on the pictures; then "20" things asked; the still's 2
// lands at 9.4, the clip's "14 to" at 11.6 and its 80 at 12.2, each with a cost bar on one scale. From 12.45 the halves shrink fast
// into their tiles and the wall arrives, every other tile a dim picture waiting.
// [13.15,17.65] "wall": the twenty tiles fill the whole canvas, gutters of 3 px. Eighteen light up one by one; the two
// that were never run mark themselves as "not run" with the voice.
// [17.65,29.9] "close": the verdict states land tile by tile (amber frame and tick, or drained grey with a coral corner),
// then a navy band across the upper middle: "11 of 18 usable", "Stills: yes.", "Clips: not yet.". The last 1.5 s hold.
// Words stay out of the caption band (70% to 100% of the height) and, in the vertical cut, out of the right 12%.
// Every word is drawn here, never taken from a picture. Data, verdicts and labels as hf4-wall (ledger.json); look per
// design.md. A lab scene component (see ../harness.js). render(t) is a pure function of t. Apache-2.0.

export const meta = {
  id: 'hf6-wall',
  title: 'Higgsfield v0.5: the question, a still against a clip, the wall, the verdict (full frame)',
  beat: 'What can AI add to films drawn in code, and at what cost? A still costs 2 credits, a clip 14 to 80; both shrink into a full-frame wall of the twenty things we asked one AI service for; eighteen come back, two never ran; then the verdicts: eleven of eighteen usable, stills yes, clips not yet.',
  seconds: 29.9,
  spans: { open: [0, 13.15], wall: [13.15, 17.65], close: [17.65, 29.9] },
  sources: [
    { title: 'Higgsfield ledger (higgsfield.c)', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' },
    { title: 'Design (design.c)', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield-showreel/design.md' },
  ],
};

const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const INK = '#f4f1e8', AMBER = '#ffc857', CORAL = '#ff6b5e', NAVY = '#0b1420';
const W_IMG = 'Image made by AI', W_VID = 'Video made by AI', W_KEY = 'AI = image or video made by AI';

// the twenty requests in the order we asked. v: u usable, n not usable, i internal, r not run (ledger.json).
const TILES = [
  { name: 'Plate', v: 'u', pic: 'plate' }, { name: 'Storyboard', v: 'u', pic: 'water' }, { name: 'Mist loop', v: 'u', pic: 'mist' },
  { name: 'Poster', v: 'u', pic: 'poster' }, { name: 'Plate again', v: 'n', pic: 'sr01' }, { name: 'Infographic', v: 'u', pic: 'sr02' },
  { name: 'Poster with title', v: 'u', pic: 'sr03' }, { name: 'Icons', v: 'u', pic: 'icons' }, { name: 'Moving plate', v: 'n', pic: 'sr05' },
  { name: 'Loop', v: 'n', pic: 'sr06' }, { name: 'Camera move', v: 'n', pic: 'sr07' }, { name: 'Stinger', v: 'n', pic: 'sr08' },
  { name: 'Presenter', v: 'i' }, { name: 'Sprite', v: 'u', pic: 'sprite' }, { name: '3D model', v: 'u', pic: 'model' },
  { name: 'Motion graphics', v: 'r' }, { name: 'Explainer', v: 'r' }, { name: 'Finishing', v: 'n', pic: 'sr14' },
  { name: 'Our look', v: 'u', pic: 'look' }, { name: 'Infographic 2', v: 'u', pic: 'sr16' },
];
const N = TILES.length, I_PLATE = 0, I_MOVING = 8, HEROES = [I_PLATE, I_MOVING];

// timings, seconds from the component's start, each on the word that names it
const T_Q = [1.2, 5.45], T_Q_LINES = [1.35, 4.05]; // "what can it add to films drawn in code," 1.35; "and at what cost?" 4.05
const T_20 = [6.55, 7.5];                   // "We asked it for twenty things" (5.8 to 7.3): the 20 lands at 6.9
const T_STILL_IN = 7.95, T_STILL_N = [8.15, 9.4]; // "A still cost about two credits" (7.95 to 9.8): the 2 lands at 9.4
const T_CLIP_IN = 10.35, T_CLIP_14 = 11.6, T_CLIP_N = [11.6, 12.2]; // "A clip," 10.35; "fourteen to eighty": 14 to at 11.6, 80 at 12.2
const T_SHRINK = [12.45, 13.2], T_KEY = 12.95;
const WALL0 = 13.15, T_FILL0 = WALL0 + 0.25, T_FILL_END = WALL0 + 1.5, FILL = 0.25; // "Eighteen came back"
const T_NOTRUN = [WALL0 + 2.5, WALL0 + 3.0];                                       // "Two were never run"
const CLOSE0 = 17.65, T_VERD0 = CLOSE0 + 2.6, T_VERD1 = CLOSE0 + 5.0 - 0.35, VERD = 0.35; // "Eleven of the eighteen results were usable"
const T_COUNTLINE = CLOSE0 + 4.75, T_STILLS = CLOSE0 + 6.3, T_CLIPS = CLOSE0 + 9.3, T_HOLD = 29.9 - 1.5; // 4.8, 6.3, 9.3

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const lerp = (a, b, k) => a + (b - a) * k;
const lerpR = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), w: lerp(a.w, b.w, k), h: lerp(a.h, b.h, k) });

// fill order: every tile that came back, in the order we asked (the heroes are already lit); not run tiles wait
const FILLERS = TILES.map((d, i) => i).filter((i) => !HEROES.includes(i) && TILES[i].v !== 'r');
const NOTRUN = TILES.map((d, i) => i).filter((i) => TILES[i].v === 'r');
const tFill = (i) => { const j = FILLERS.indexOf(i); return T_FILL0 + (j * (T_FILL_END - T_FILL0 - FILL)) / (FILLERS.length - 1); };
const tNotRun = (i) => lerp(T_NOTRUN[0], T_NOTRUN[1], NOTRUN.indexOf(i));
const tVerd = (i) => T_VERD0 + (i * (T_VERD1 - T_VERD0)) / (N - 1);

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
// one tile: its picture (or a sprite or clip frame) cover-fit to the tile, or fitted by height on navy; can wait dim,
// drain to grey and darken
const TILE_FS = `precision highp float;
uniform sampler2D map; uniform vec4 rect; uniform vec2 size; uniform float sat, bright, contain, cAspect, fill, hasPic;
varying vec2 vUv;
void main(){
  vec2 q = vUv; float inPic = 1.0;
  if (contain > 0.5) { q.x = (q.x - 0.5) * (size.x / size.y) / cAspect + 0.5; inPic = step(0.0, q.x) * step(q.x, 1.0); }
  vec4 tex = texture2D(map, rect.xy + clamp(q, 0.0, 1.0) * rect.zw);
  vec3 base = vec3(0.071, 0.149, 0.227);
  vec3 col = mix(base, tex.rgb, tex.a * inPic * hasPic);
  // waiting: the picture is there but dim and grey, so the wall is a mosaic before it lights
  float wait = 1.0 - fill;
  float g0 = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, mix(vec3(g0), col, 0.35) * 0.2 + base * 0.25, wait * hasPic);
  float g = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(g), col, sat) * bright;
  gl_FragColor = vec4(col, 1.0);
}`;

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(0, 1280, 0, -720, -10, 10);
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  const asset = (f) => new URL(`../hf-assets/${f}`, import.meta.url).href;

  // every picture, loaded before the first frame
  const loader = new THREE.TextureLoader();
  const fix = (t) => { t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.colorSpace = THREE.NoColorSpace; return keep(t); };
  const loadTex = (f) => loader.loadAsync(asset(f)).then(fix);
  const loadSvg = async (f) => {
    const img = new Image(); img.src = asset(f); await img.decode();
    const cv = document.createElement('canvas'); cv.width = 1344; cv.height = 768;
    const c = cv.getContext('2d'); c.fillStyle = NAVY; c.fillRect(0, 0, cv.width, cv.height); c.drawImage(img, 0, 0, cv.width, cv.height);
    return fix(new THREE.CanvasTexture(cv));
  };
  const [plate, water, mist, poster, sr01, icons, sr05, sr06, sr08, sprite, lantern, sr14, look, sr02, sr03, sr16, sr07] = await Promise.all([
    loadTex('t1-2-plate-hq.webp'), loadTex('t2-waterfall.webp'), loadTex('t3-mist-sheet-480.webp'), loadTex('t4-poster.webp'),
    loadTex('sr01-plate.webp'), loadSvg('sr04-icons.svg'), loadTex('sr05-sheet-480.webp'), loadTex('sr06-sheet-480.webp'),
    loadTex('sr08-sheet-480.webp'), loadTex('sr10-lantern-sprite-16x1.webp'), loadTex('sr10-lantern-source.webp'),
    loadTex('sr14-angle.webp'), loadTex('sr15-our-look.webp'),
    loadTex('sr02-infographic.webp'), loadTex('sr03-poster-title.webp'), loadTex('sr16-infographic.webp'), loadTex('sr07-sheet-480.webp')]);
  // a clip sheet: 6x4, 24 frames over the clip's own length (manifest frame_at_t), looping on t
  const clip = (secs) => [6, 4, (t) => Math.floor(((t % secs) / secs) * 24) % 24];
  // aspect: of one frame; crop: a fixed window in the picture (u0, v0 from the top, u1, v1)
  const PICS = {
    plate: { tex: plate, label: W_IMG, aspect: 1280 / 720 },
    water: { tex: water, label: W_IMG, aspect: 640 / 362 },
    mist: { tex: mist, label: W_VID, aspect: 16 / 9, sheet: clip(5.2) },
    poster: { tex: poster, label: W_IMG, aspect: 640 / 333 },
    sr01: { tex: sr01, label: W_IMG, aspect: 16 / 9 },
    icons: { tex: icons, label: W_IMG, aspect: 2688 / 1536 },
    sr05: { tex: sr05, label: W_VID, aspect: 16 / 9, sheet: clip(5.04) },
    sr06: { tex: sr06, label: W_VID, aspect: 16 / 9, sheet: clip(8.0) },
    sr08: { tex: sr08, label: W_VID, aspect: 16 / 9, sheet: clip(2.04) },
    sr07: { tex: sr07, label: W_VID, aspect: 16 / 9, sheet: clip(15.08) },
    sprite: { tex: sprite, label: W_IMG, aspect: 1, contain: true, sheet: [16, 1, (t) => Math.floor(t * 10) % 16] },
    // the 3D model's source still, cropped inside the lantern so its grey background stays out of frame
    model: { tex: lantern, label: W_IMG, aspect: 1, crop: [0.3, 0.3, 0.7, 0.7] },
    sr14: { tex: sr14, label: W_IMG, aspect: 640 / 361 },
    look: { tex: look, label: W_IMG, aspect: 1280 / 723 },
    // fy: where a vertical crop sits (0.5 centre, 1 the foot), so the infographics' own titles fall out of frame
    sr02: { tex: sr02, label: W_IMG, aspect: 1080 / 1341, fy: 1 },
    sr03: { tex: sr03, label: W_IMG, aspect: 1200 / 624 },
    sr16: { tex: sr16, label: W_IMG, aspect: 1080 / 1350, fy: 1 },
  };
  const blank = keep(new THREE.DataTexture(new Uint8Array([18, 38, 58, 255]), 1, 1)); blank.needsUpdate = true;
  const quad = keep(new THREE.PlaneGeometry(2, 2)), unit = keep(new THREE.PlaneGeometry(1, 1));

  const tiles = TILES.map((d, i) => {
    const P = d.pic ? PICS[d.pic] : null;
    const u = { map: { value: P ? P.tex : blank }, rect: { value: new THREE.Vector4(0, 0, 1, 1) }, size: { value: new THREE.Vector2(1, 1) },
      fill: { value: 0 }, sat: { value: 1 }, bright: { value: 1 }, hasPic: { value: P ? 1 : 0 }, contain: { value: P && P.contain ? 1 : 0 }, cAspect: { value: P ? P.aspect : 1 } };
    const m = new THREE.Mesh(unit, keep(new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: TILE_FS, depthTest: false, depthWrite: false })));
    m.frustumCulled = false; m.renderOrder = HEROES.includes(i) ? 2 : 1; scene.add(m);
    return { d, P, m, u };
  });

  // all the words, frames and marks: one canvas over the picture, redrawn each frame
  const hudCv = document.createElement('canvas'), hud = hudCv.getContext('2d'), hudTex = keep(new THREE.CanvasTexture(hudCv));
  hudTex.minFilter = THREE.LinearFilter; hudTex.generateMipmaps = false; hudTex.colorSpace = THREE.NoColorSpace;
  const hudMesh = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: hudTex } },
    vertexShader: 'varying vec2 v; void main(){ v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 v; void main(){ gl_FragColor = texture2D(map, v); }' })));
  hudMesh.frustumCulled = false; hudMesh.renderOrder = 20; scene.add(hudMesh);

  // the layout for a canvas: a full-bleed grid with 3 px gutters. The last row starts high enough that its words, at
  // its top edge, end above the caption band; in the vertical cut the last column is wider so its names end left of
  // the platform buttons (right 12%).
  let W = 0, H = 0, K = 1, portrait = true, cells = [], halves = [], R = 0, B = 0;
  function layout(w, h) {
    portrait = h > w; K = Math.min(w, h) / 720; const g = 3;
    const cols = portrait ? 4 : 5, rows = portrait ? 5 : 4;
    R = portrait ? w * 0.88 : w; B = h * 0.7;
    const xs = [];
    if (portrait) { const x3 = Math.round(w * 0.682), cw = (x3 - g * 3) / 3; for (let c = 0; c < 3; c++) xs.push([c * (cw + g), cw]); xs.push([x3, w - x3]); }
    else { const cw = (w - g * (cols - 1)) / cols; for (let c = 0; c < cols; c++) xs.push([c * (cw + g), cw]); }
    const last = Math.round(h * (portrait ? 0.615 : 0.6)), rh = (last - g * (rows - 1)) / (rows - 1), ys = [];
    for (let r = 0; r < rows - 1; r++) ys.push([r * (rh + g), rh]); ys.push([last, h - last]);
    cells = TILES.map((_, i) => { const c = i % cols, r = Math.floor(i / cols); return { x: xs[c][0], y: ys[r][0], w: xs[c][1], h: ys[r][1], row: r, rows }; });
    halves = portrait ? [{ x: 0, y: 0, w, h: (h - g) / 2 }, { x: 0, y: (h + g) / 2, w, h: (h - g) / 2 }]
      : [{ x: 0, y: 0, w: (w - g) / 2, h }, { x: (w + g) / 2, y: 0, w: (w - g) / 2, h }];
  }

  const shrinkK = (t) => ease((t - T_SHRINK[0]) / (T_SHRINK[1] - T_SHRINK[0]));
  // a tile at time t: where it is, how lit its picture is, and its verdict so far
  function state(i, t) {
    const d = TILES[i], hero = HEROES.indexOf(i);
    const s = { r: cells[i], pic: 0, verd: 0, hero, big: 0, clipT: t, mark: 0 };
    if (hero >= 0) { const k = shrinkK(t); s.r = lerpR(halves[hero], cells[i], k); s.big = 1 - k; s.pic = 1; }
    else if (d.v === 'r') s.mark = sstep((t - tNotRun(i)) / 0.35);
    else s.pic = sstep((t - tFill(i)) / FILL);
    s.verd = sstep((t - tVerd(i)) / VERD);
    if (d.v === 'n' && PICS[d.pic] && PICS[d.pic].sheet) s.clipT = Math.min(t, tVerd(i)); // a failed clip stops when judged
    return s;
  }

  // --- the words layer (canvas px; sizes in px at S = 720, times K) ---
  const font = (size, w = 600) => `${w} ${Math.round(size * K)}px ${FONT}`;
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function wrap(ctx, txt, maxW) {
    const words = txt.split(' '), out = []; let cur = '';
    for (const wd of words) { const t2 = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(t2).width > maxW) { out.push(cur); cur = wd; } else cur = t2; }
    if (cur) out.push(cur); return out;
  }
  function pill(ctx, x, y, txt, a) { // the full label: solid ink pill, navy words, 28 px, top edge at y
    ctx.font = font(28); const h = 40 * K, pw = ctx.measureText(txt).width + 26 * K;
    ctx.globalAlpha = a; ctx.fillStyle = INK; rr(ctx, x, y, pw, h, h / 2); ctx.fill();
    ctx.fillStyle = NAVY; ctx.textAlign = 'left'; ctx.fillText(txt, x + 13 * K, y + h - 11 * K);
  }
  function tag(ctx, x, y, a) { // the small "AI" corner tag
    ctx.font = font(24); const h = 30 * K, pw = ctx.measureText('AI').width + 14 * K;
    ctx.globalAlpha = a; ctx.fillStyle = INK; rr(ctx, x, y, pw, h, 6 * K); ctx.fill();
    ctx.fillStyle = NAVY; ctx.textAlign = 'left'; ctx.fillText('AI', x + 7 * K, y + 23 * K); return pw;
  }
  function tick(ctx, x, y, s, a) { // an amber check mark in a small navy disc, top right
    ctx.globalAlpha = a; ctx.fillStyle = NAVY; ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = AMBER; ctx.lineWidth = 3 * K; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(x - s * 0.48, y + s * 0.02); ctx.lineTo(x - s * 0.12, y + s * 0.38); ctx.lineTo(x + s * 0.5, y - s * 0.36); ctx.stroke(); ctx.lineCap = 'butt';
  }
  function door(ctx, cx, cy, dh, a) { // a closed door in ink: frame, panels, handle, floor line
    const dw = dh * 0.6, y0 = cy - dh / 2, x0 = cx - dw / 2;
    ctx.globalAlpha = a; ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * K; ctx.lineJoin = 'round';
    ctx.strokeRect(x0, y0, dw, dh); ctx.globalAlpha = a * 0.6; ctx.lineWidth = 1.5 * K;
    const ins = dw * 0.18; ctx.strokeRect(x0 + ins, y0 + ins, dw - ins * 2, dh * 0.34); ctx.strokeRect(x0 + ins, y0 + dh * 0.52, dw - ins * 2, dh * 0.34);
    ctx.globalAlpha = a; ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x0 + dw * 0.8, y0 + dh * 0.5, 3 * K, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x0 - dw * 0.35, y0 + dh); ctx.lineTo(x0 + dw * 1.35, y0 + dh); ctx.lineWidth = 2.5 * K; ctx.stroke();
  }
  // a dark gradient at one edge of a rectangle, for words on a picture (dir 1: from the top edge down, -1: up from the bottom)
  function shade(ctx, r, y, len, dir, a, top = 0.85) {
    const y1 = y + dir * len, gr = ctx.createLinearGradient(0, y, 0, y1);
    gr.addColorStop(0, `rgba(11,20,32,${top})`); gr.addColorStop(0.55, `rgba(11,20,32,${top * 0.6})`); gr.addColorStop(1, 'rgba(11,20,32,0)');
    ctx.globalAlpha = a; ctx.fillStyle = gr; ctx.fillRect(r.x, Math.min(y, y1), r.w, Math.abs(len));
  }

  // the open: the question, the twenty, then the two costs on one scale
  function drawOpen(ctx, t) {
    const out = 1 - sstep((t - T_SHRINK[0]) / 0.3); if (out <= 0) return;
    const [A, Bh] = halves, x0 = 40 * K;
    // where the words sit: in the vertical cut near the seam (the still's above it, the clip's below), in landscape
    // across the top of both halves
    const qa = sstep((t - T_Q[0]) / 0.5) * (1 - sstep((t - T_Q[1]) / 0.5));
    const na = sstep((t - T_20[0]) / 0.35) * (1 - sstep((t - T_20[1]) / 0.35));
    const sa = sstep((t - T_STILL_IN) / 0.3), ca = sstep((t - (T_CLIP_IN - 0.05)) / 0.3);
    // shades behind the words
    if (portrait) {
      shade(ctx, A, 0, 330 * K, 1, out * Math.max(qa, na) * 0.9);
      shade(ctx, A, A.y + A.h, 230 * K, -1, out * sa);
      shade(ctx, Bh, Bh.y, 290 * K, 1, out * ca);
    } else {
      shade(ctx, { x: 0, y: 0, w: W, h: H }, 0, 430 * K, 1, out * Math.max(qa, na, sa, ca));
    }
    // the labels, one per picture, top left inside it (the bottom left sits in the caption band)
    pill(ctx, A.x + 12 * K, A.y + 12 * K, W_IMG, out);
    pill(ctx, Bh.x + 12 * K, Bh.y + 12 * K, W_VID, out);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    // the question
    if (qa > 0) {
      ctx.globalAlpha = out * qa; ctx.fillStyle = INK; ctx.font = font(portrait ? 76 : 84);
      const lines = ['What can AI add,', 'and at what cost?'], lh = (portrait ? 88 : 96) * K, y0 = (portrait ? 150 : 170) * K;
      lines.forEach((l, j) => { ctx.globalAlpha = out * qa * sstep((t - T_Q_LINES[j] + 0.15) / 0.4); ctx.fillText(l, x0, y0 + j * lh); });
    }
    // the twenty
    if (na > 0) { // fades up from 6.55, fully there at 6.9
      ctx.globalAlpha = out * na; ctx.fillStyle = INK; ctx.font = font(168); ctx.fillText('20', x0, (portrait ? 250 : 260) * K);
      const nw = ctx.measureText('20').width; ctx.font = font(36);
      ctx.fillText('things we', x0 + nw + 24 * K, (portrait ? 200 : 210) * K); ctx.fillText('asked it for', x0 + nw + 24 * K, (portrait ? 250 : 260) * K);
    }
    // the costs: a number, a bar on one scale (80 credits = the full width), and what it bought
    const scale = (portrait ? W : A.w) - 80 * K;
    const cost = (rect, base, a, parts, bar, desc) => {
      if (a <= 0) return;
      const bx = rect.x + x0; ctx.globalAlpha = out * a; let x = bx;
      for (const [txt, col, size, pa = 1] of parts) { ctx.globalAlpha = out * a * pa; ctx.font = font(size); ctx.fillStyle = col; ctx.fillText(txt, x, base); x += ctx.measureText(txt).width; }
      const by = base + 22 * K; ctx.lineWidth = 8 * K;
      for (const [from, to, col, dashed, ba = 1] of bar) { if (to <= from || ba <= 0) continue; ctx.globalAlpha = out * a * ba; ctx.strokeStyle = col; ctx.setLineDash(dashed ? [16 * K, 10 * K] : []);
        ctx.beginPath(); ctx.moveTo(bx + (scale * from) / 80, by); ctx.lineTo(bx + Math.max((scale * to) / 80, (scale * from) / 80 + 6 * K), by); ctx.stroke(); }
      ctx.setLineDash([]); ctx.globalAlpha = out * a;
      desc.forEach(([txt, size], j) => { ctx.font = font(size, j ? 400 : 600); ctx.fillStyle = INK; ctx.fillText(txt, bx, by + (44 + j * 36) * K); });
    };
    const kS = ease((t - T_STILL_N[0]) / (T_STILL_N[1] - T_STILL_N[0])), vS = 2 * kS;
    const kC = ease((t - T_CLIP_N[0]) / (T_CLIP_N[1] - T_CLIP_N[0])), vC = 14 + 66 * kC, lo = 14;
    const showC = String(Math.round(vC)), p14 = sstep((t - (T_CLIP_14 - 0.3)) / 0.3), p80 = sstep((kC - 0.12) / 0.2); // the 80 shows once it is counting up past 14
    const sBase = portrait ? A.y + A.h - 110 * K : 300 * K, cBase = portrait ? Bh.y + 170 * K : 300 * K;
    cost(A, sBase, sa, [[String(Math.round(vS)), AMBER, 168]], [[0, vS, AMBER, false]], [['credits, a still', 36]]);
    cost(Bh, cBase, ca, [['14', CORAL, 150, p14], [' to ', INK, 56, p14], [showC, CORAL, 150, p80]], [[0, lo, CORAL, false, p14], [lo, vC, CORAL, true, p80 * (kC > 0 ? 1 : 0)]],
      [['credits, a clip', 36], ['the 80 built on a weak still', 28]]);
  }

  function drawWall(ctx, t) {
    // the frame's one key line for the small AI tags, on a navy pill at the foot of the row above the last
    const ka = sstep((t - T_KEY) / 0.5) * (1 - sstep((t - (T_STILLS - 0.6)) / 0.4));
    for (let i = 0; i < N; i++) {
      const d = TILES[i], s = state(i, t), r = s.r, P = tiles[i].P, small = 1 - s.big;
      if (small < 0.9 && s.hero >= 0) continue;
      const lit = s.hero >= 0 ? sstep((t - T_KEY) / 0.4) : d.v === 'r' ? s.mark : s.pic;
      if (lit <= 0.01) continue;
      const pad = 10 * K, maxX = Math.min(r.x + r.w - pad, R - 4 * K), avail = maxX - (r.x + pad);
      // placeholders: not run (dashed outline) and internal (the closed door)
      if (d.v === 'r') { ctx.globalAlpha = lit * 0.35; ctx.strokeStyle = INK; ctx.lineWidth = 1.5 * K; ctx.setLineDash([6 * K, 5 * K]); ctx.strokeRect(r.x + 4 * K, r.y + 4 * K, r.w - 8 * K, r.h - 8 * K); ctx.setLineDash([]); }
      if (d.v === 'i') door(ctx, r.x + r.w / 2, r.y + r.h * 0.58, Math.min(r.h * 0.4, 110 * K), lit);
      // the words, stacked from the top edge: AI tag (with the name beside it when it fits), name, state
      ctx.font = font(24); const nameW = ctx.measureText(d.name).width, tagW = P ? ctx.measureText('AI').width + 14 * K : 0;
      const tickRoom = d.v === 'u' ? 34 * K : 0, beside = P && tagW + 8 * K + nameW <= avail - tickRoom;
      const nameLines = beside ? [d.name] : wrap(ctx, d.name, avail);
      const word = d.v === 'n' ? 'not usable' : d.v === 'r' ? 'not run' : d.v === 'i' ? 'internal' : '';
      const showWord = d.v === 'n' ? s.verd : lit;
      let y = r.y + pad; const lines = (P && !beside ? 1 : 0) + nameLines.length + (word ? 1 : 0);
      shade(ctx, r, r.y, (pad + 30 * K * lines + 40 * K), 1, lit * 0.95);
      if (P) tag(ctx, r.x + pad, y, lit);
      ctx.globalAlpha = lit; ctx.fillStyle = INK; ctx.font = font(24); ctx.textAlign = 'left';
      if (beside) { ctx.fillText(d.name, r.x + pad + tagW + 8 * K, y + 23 * K); y += 30 * K; }
      else { if (P) y += 30 * K; nameLines.forEach((l) => { ctx.fillText(l, r.x + pad, y + 23 * K); y += 28 * K; }); }
      if (word && showWord > 0.01) { ctx.globalAlpha = showWord * (d.v === 'r' ? 0.85 : 1); ctx.font = font(24, 400); ctx.fillText(word, r.x + pad, y + 25 * K); }
      // the verdict marks
      const va = s.verd;
      if (va > 0 && d.v === 'u') {
        ctx.globalAlpha = va; ctx.strokeStyle = AMBER; ctx.lineWidth = 2.5 * K; ctx.strokeRect(r.x + 1.5 * K, r.y + 1.5 * K, r.w - 3 * K, r.h - 3 * K);
        tick(ctx, r.x + r.w - 20 * K, r.y + 20 * K, 14 * K, va);
      } else if (va > 0 && d.v === 'n') {
        const c = Math.min(r.w, r.h) * 0.32, k = va; ctx.globalAlpha = 1; ctx.strokeStyle = CORAL; ctx.lineWidth = 6 * K; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(r.x + r.w - c, r.y + 4 * K); ctx.lineTo(r.x + r.w - c + (c - 4 * K) * k, r.y + 4 * K + (c - 4 * K) * k); ctx.stroke(); ctx.lineCap = 'butt';
      }
    }
    if (ka > 0) {
      const row = cells.find((c) => c.row === c.rows - 2), y = row.y + row.h - 52 * K;
      ctx.font = font(28); const pw = ctx.measureText(W_KEY).width + 28 * K;
      ctx.globalAlpha = ka * 0.8; ctx.fillStyle = NAVY; rr(ctx, 8 * K, y, pw, 42 * K, 21 * K); ctx.fill();
      ctx.globalAlpha = ka; ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.fillText(W_KEY, 22 * K, y + 31 * K);
    }
  }

  // the close: the verdict on a navy 85% band across the upper middle, over the row of clips in the vertical cut
  function drawVerdict(ctx, t) {
    const ca = sstep((t - (T_COUNTLINE - 0.15)) / 0.35), sa = sstep((t - (T_STILLS - 0.1)) / 0.3), la = sstep((t - (T_CLIPS - 0.1)) / 0.3);
    const ba = Math.max(ca, sa); if (ba <= 0) return;
    ctx.textAlign = 'left';
    if (portrait) {
      const by = 384 * K, bh = 214 * K, x0 = 40 * K;
      ctx.globalAlpha = ba * 0.85; ctx.fillStyle = NAVY; ctx.fillRect(0, by, W, bh);
      ctx.font = font(80); ctx.globalAlpha = sa; ctx.fillStyle = AMBER; ctx.fillText('Stills: yes.', x0, by + 76 * K);
      ctx.globalAlpha = la; ctx.fillStyle = CORAL; ctx.fillText('Clips: not yet.', x0, by + 160 * K);
      ctx.font = font(32, 400); ctx.globalAlpha = ca; ctx.fillStyle = INK; ctx.fillText('11 of 18 usable · 326 credits', x0, by + 200 * K);
    } else {
      // across the seam between the second and third rows, so every one of the eleven amber frames still shows in part
      const by = cells[5].y + cells[5].h + 1.5 * K - 76 * K, bh = 152 * K;
      ctx.globalAlpha = ba * 0.85; ctx.fillStyle = NAVY; ctx.fillRect(0, by, W, bh);
      ctx.font = font(80); const w1 = ctx.measureText('Stills: yes.').width, w2 = ctx.measureText('Clips: not yet.').width, gap = 56 * K, x0 = (W - w1 - gap - w2) / 2;
      ctx.globalAlpha = sa; ctx.fillStyle = AMBER; ctx.fillText('Stills: yes.', x0, by + 82 * K);
      ctx.globalAlpha = la; ctx.fillStyle = CORAL; ctx.fillText('Clips: not yet.', x0 + w1 + gap, by + 82 * K);
      ctx.font = font(32, 400); ctx.globalAlpha = ca; ctx.fillStyle = INK; ctx.fillText('11 of 18 usable · 326 credits', x0, by + 128 * K);
    }
  }

  function drawWords(t) {
    const ctx = hud; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H); ctx.textBaseline = 'alphabetic'; ctx.lineCap = 'butt';
    drawWall(ctx, t); drawOpen(ctx, t); drawVerdict(ctx, t);
    ctx.globalAlpha = 1; hudTex.needsUpdate = true;
  }

  function render(time, w, h) {
    if (w !== W || h !== H) {
      W = w; H = h; layout(w, h); renderer.setSize(w, h, false); hudCv.width = w; hudCv.height = h;
      camera.left = 0; camera.right = w; camera.top = 0; camera.bottom = -h; camera.updateProjectionMatrix();
    }
    const t = reduced ? 29.3 : clamp(time, 0, meta.seconds), ta = Math.min(t, T_HOLD);
    tiles.forEach((tl, i) => {
      const s = state(i, ta), u = tl.u, P = tl.P, d = tl.d, r = s.r;
      tl.m.position.set(r.x + r.w / 2, -(r.y + r.h / 2), 0); tl.m.scale.set(r.w, r.h, 1); u.size.value.set(r.w, r.h);
      const nv = d.v === 'n' ? s.verd : 0, rv = d.v === 'r' ? s.mark : 0;
      u.fill.value = P ? s.pic : 0; u.sat.value = lerp(1, 0.25, nv); u.bright.value = lerp(1, 0.45, nv) * lerp(1, 0.75, rv);
      if (!P) return;
      // the picture's window: a clip or sprite frame, or a crop, then cover-fit to the tile
      let ox = 0, oy = 0, sx = 1, sy = 1, pa = P.aspect;
      if (P.sheet) { const [cols, rows, at] = P.sheet, f = at(s.clipT), cc = f % cols, ro = Math.floor(f / cols); sx = 1 / cols; sy = 1 / rows; ox = cc * sx; oy = 1 - (ro + 1) * sy; }
      if (P.crop) { const [u0, v0, u1, v1] = P.crop; ox = u0; sx = u1 - u0; oy = 1 - v1; sy = v1 - v0; pa = (P.aspect * sx) / sy; }
      if (!P.contain) { const ta2 = r.w / r.h;
        if (pa > ta2) { const f = ta2 / pa; ox += (sx * (1 - f)) / 2; sx *= f; } else { const f = pa / ta2; oy += sy * (1 - f) * (1 - (P.fy ?? 0.5)); sy *= f; } }
      u.rect.value.set(ox, oy, sx, sy);
    });
    drawWords(ta);
    renderer.render(scene, camera);
  }
  function dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
