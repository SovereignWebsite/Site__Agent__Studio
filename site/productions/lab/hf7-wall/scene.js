// The wall, v0.6, one picture at a time: the opening, the wall and the close of the Higgsfield showreel, as one 30.77
// second component the film plays in three spans, timed to the voice at natural speed (film lead, 3 Dec 2026:
// open [0,13.15], wall [13.15,17.65], close [17.65,30.77]). Copied from hf6-wall and changed per the v0.6 review:
// no stacked halves, no thumbnail strip, every picture full frame, big numbers on the words that name them.
// [0,13.15] "open": four full-frame pictures, cut on the words. The plate's glowing horizon behind "The question"; the poster behind a
// huge "20" as twenty marks fill; the storyboard still behind a huge amber "2 credits"; the clip SR-06 (the loop) behind a huge
// coral "14 to 80 credits". From 12.55 the clip shrinks into its tile and the wall arrives around it.
// [13.15,17.65] "wall": the twenty tiles fill the whole canvas; eighteen light up as "18 back" lands; one beat of the
// whole wall, then the camera goes in on the two that were never run, SR-12 and SR-13, one card each across the frame,
// under one line "2 not run".
// [17.65,30.77] "close": one full-bleed picture (our look, SR-15), darkened under the verdict: "The answer",
// "11 of 18 usable", "326 credits", "Stills: yes.", "Clips: not yet.", each on its word. The last 1.47 s hold.
// Words stay between 10% of the height (the platforms' top bar) and 74% (the player's caption band).
// Every word is drawn here, never taken from a picture. Data and labels as hf4-wall (ledger.json); look per design.md.
// A lab scene component (see ../harness.js). render(t) is a pure function of t. Apache-2.0.

export const meta = {
  id: 'hf7-wall',
  title: 'Higgsfield v0.6: the question, the costs, the wall, the verdict (one picture at a time)',
  beat: 'What can AI add to films drawn in code, and at what cost? Twenty things asked; a still costs about 2 credits, a clip 14 to 80; eighteen come back, two never ran; then the answer: eleven of eighteen usable for 326 credits, stills yes, clips not yet.',
  seconds: 30.77,
  spans: { open: [0, 13.15], wall: [13.15, 17.65], close: [17.65, 30.77] },
  sources: [
    { title: 'Higgsfield ledger (higgsfield.c)', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' },
    { title: 'Design (design.c)', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield-showreel/design.md' },
  ],
};

const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const INK = '#f4f1e8', AMBER = '#ffc857', CORAL = '#ff6b5e', NAVY = '#0b1420', PANEL = '#12263a';
const W_IMG = 'Image made by AI', W_VID = 'Video made by AI', W_KEY = 'AI = image or video made by AI';

// the twenty requests in the order we asked (T1 to T4, then SR-01 to SR-16). v: u usable, n not usable, i internal,
// r not run (ledger.json).
const TILES = [
  { name: 'Plate', v: 'u', pic: 'plate' }, { name: 'Storyboard', v: 'u', pic: 'water' }, { name: 'Mist loop', v: 'u', pic: 'mist' },
  { name: 'Poster', v: 'u', pic: 'poster' }, { name: 'Plate again', v: 'n', pic: 'sr01' }, { name: 'Infographic', v: 'u', pic: 'sr02' },
  { name: 'Poster with title', v: 'u', pic: 'sr03' }, { name: 'Icons', v: 'u', pic: 'icons' }, { name: 'Moving plate', v: 'n', pic: 'sr05' },
  { name: 'Loop', v: 'n', pic: 'sr06' }, { name: 'Camera move', v: 'n', pic: 'sr07' }, { name: 'Stinger', v: 'n', pic: 'sr08' },
  { name: 'Presenter', v: 'i' }, { name: 'Sprite', v: 'u', pic: 'sprite' }, { name: '3D model', v: 'u', pic: 'model' },
  { name: 'Motion graphics', v: 'r', id: 'SR-12' }, { name: 'Explainer', v: 'r', id: 'SR-13' }, { name: 'Finishing', v: 'n', pic: 'sr14' },
  { name: 'Our look', v: 'u', pic: 'look' }, { name: 'Infographic 2', v: 'u', pic: 'sr16' },
];
const N = TILES.length, I_MOVING = 9, NOTRUN = [15, 16];

// timings, seconds from the component's start, each on the word that names it (voice cues include the 0.25 s lead)
const T_END = 30.77, T_HOLD = 29.3;
// open: "The question" 0.25; "We asked it for twenty things" 5.83 to 7.28; "A still cost about two credits" 7.96 to
// 9.78; "A clip," 10.37; "fourteen to eighty" 11.34 to 12.27
const SHOTS = [['plate', 0, 5.75], ['poster', 5.75, 7.9], ['water', 7.9, 10.3], ['clipf', 10.3, 13.2]];
const T_QLINE = 0.25, T_MARKS = [5.95, 6.7], T_20 = 6.7, T_STILL_IN = 8.0, T_2 = 8.95;
const T_CLIP_IN = 10.37, T_14 = 11.34, T_80 = 11.9, T_OPEN_OUT = 12.4, T_SHRINK = [12.55, 13.2];
// wall: "Eighteen came back." 0.25 to 1.52; "Two were never run." 2.48 to 3.80 (block-local)
const WALL0 = 13.15, T_FILL0 = WALL0 + 0.2, T_FILL_END = WALL0 + 1.2, FILL = 0.25, T_18 = WALL0 + 0.25;
const T_IN = [WALL0 + 2.0, WALL0 + 2.45]; // go in on SR-12 and SR-13 together, one card each
const T_2NR = WALL0 + 2.48;
// close: "So," 0.25; "the answer." 1.30; "Eleven of the eighteen..." 2.83; "for three hundred..." 6.32;
// "Stills, yes." 9.29; "Clips, not yet." 11.09 (block-local)
const CLOSE0 = 17.65, T_ANSWER = CLOSE0 + 1.3, T_11 = CLOSE0 + 2.83, T_326 = CLOSE0 + 6.32, T_STILLS = CLOSE0 + 9.29, T_CLIPS = CLOSE0 + 11.09;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const lerp = (a, b, k) => a + (b - a) * k;
const lerpR = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), w: lerp(a.w, b.w, k), h: lerp(a.h, b.h, k) });
const up = (t, t0, d = 0.3) => sstep((t - t0) / d); // a word arriving: fully there d seconds after t0

// fill order: every tile that came back, in the order we asked (the loop is already lit); not run tiles wait
const FILLERS = TILES.map((d, i) => i).filter((i) => i !== I_MOVING && TILES[i].v !== 'r');
const tFill = (i) => { const j = FILLERS.indexOf(i); return T_FILL0 + (j * (T_FILL_END - T_FILL0 - FILL)) / (FILLERS.length - 1); };

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
// one picture: cover-fit to its rectangle, or fitted by height on navy; can wait dim and darken
const TILE_FS = `precision highp float;
uniform sampler2D map; uniform vec4 rect; uniform vec2 size; uniform float sat, bright, contain, cAspect, fill, hasPic;
varying vec2 vUv;
void main(){
  vec2 q = vUv; float inPic = 1.0;
  if (contain > 0.5) { q.x = (q.x - 0.5) * (size.x / size.y) / cAspect + 0.5; inPic = step(0.0, q.x) * step(q.x, 1.0); }
  vec4 tex = texture2D(map, rect.xy + clamp(q, 0.0, 1.0) * rect.zw);
  vec3 base = vec3(0.071, 0.149, 0.227);
  vec3 col = mix(base, tex.rgb, tex.a * inPic * hasPic);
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
  const [plate, water, mist, poster, sr01, icons, sr05, sr06, sr08, sprite, lantern, sr14, look, sr02, sr03, sr16, sr07, sr06f] = await Promise.all([
    loadTex('t1-2-plate-hq.webp'), loadTex('t2-waterfall.webp'), loadTex('t3-mist-sheet-480.webp'), loadTex('t4-poster.webp'),
    loadTex('sr01-plate.webp'), loadSvg('sr04-icons.svg'), loadTex('sr05-sheet-480.webp'), loadTex('sr06-sheet-480.webp'),
    loadTex('sr08-sheet-480.webp'), loadTex('sr10-lantern-sprite-16x1.webp'), loadTex('sr10-lantern-source.webp'),
    loadTex('sr14-angle.webp'), loadTex('sr15-our-look.webp'),
    loadTex('sr02-infographic.webp'), loadTex('sr03-poster-title.webp'), loadTex('sr16-infographic.webp'), loadTex('sr07-sheet-480.webp'),
    loadTex('sr06-frame.webp')]);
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
    clipf: { tex: sr06f, label: W_VID, aspect: 16 / 9 },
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

  const makeMesh = (P, order) => {
    const u = { map: { value: P ? P.tex : blank }, rect: { value: new THREE.Vector4(0, 0, 1, 1) }, size: { value: new THREE.Vector2(1, 1) },
      fill: { value: 1 }, sat: { value: 1 }, bright: { value: 1 }, hasPic: { value: P ? 1 : 0 }, contain: { value: P && P.contain ? 1 : 0 }, cAspect: { value: P ? P.aspect : 1 } };
    const m = new THREE.Mesh(unit, keep(new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: TILE_FS, depthTest: false, depthWrite: false })));
    m.frustumCulled = false; m.renderOrder = order; scene.add(m); return { m, u };
  };
  const tiles = TILES.map((d) => { const P = d.pic ? PICS[d.pic] : null; return { d, P, ...makeMesh(P, 1) }; });
  // the one full-frame picture of the open and the close
  const full = makeMesh(PICS.plate, 5);

  // all the words, frames and marks: one canvas over the picture, redrawn each frame
  const hudCv = document.createElement('canvas'), hud = hudCv.getContext('2d'), hudTex = keep(new THREE.CanvasTexture(hudCv));
  hudTex.minFilter = THREE.LinearFilter; hudTex.generateMipmaps = false; hudTex.colorSpace = THREE.NoColorSpace;
  const hudMesh = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: hudTex } },
    vertexShader: 'varying vec2 v; void main(){ v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 v; void main(){ gl_FragColor = texture2D(map, v); }' })));
  hudMesh.frustumCulled = false; hudMesh.renderOrder = 20; scene.add(hudMesh);

  // the layout for a canvas: a full-bleed grid with 3 px gutters, the last row starting high enough that its words
  // end above the caption band. TOP and BOT: where words may sit (10% to 74% of the height). X0: the left margin.
  let W = 0, H = 0, K = 1, portrait = true, cells = [], FRAME = null, TOP = 0, BOT = 0, X0 = 0;
  function layout(w, h) {
    portrait = h > w; K = Math.min(w, h) / 720; const g = 3;
    const cols = portrait ? 4 : 5, rows = portrait ? 5 : 4;
    TOP = h * 0.1; BOT = h * 0.74; X0 = 44 * K; FRAME = { x: 0, y: 0, w, h };
    const xs = [];
    if (portrait) { const x3 = Math.round(w * 0.682), cw = (x3 - g * 3) / 3; for (let c = 0; c < 3; c++) xs.push([c * (cw + g), cw]); xs.push([x3, w - x3]); }
    else { const cw = (w - g * (cols - 1)) / cols; for (let c = 0; c < cols; c++) xs.push([c * (cw + g), cw]); }
    const last = Math.round(h * (portrait ? 0.615 : 0.6)), rh = (last - g * (rows - 1)) / (rows - 1), ys = [];
    for (let r = 0; r < rows - 1; r++) ys.push([r * (rh + g), rh]); ys.push([last, h - last]);
    cells = TILES.map((_, i) => { const c = i % cols, r = Math.floor(i / cols); return { x: xs[c][0], y: ys[r][0], w: xs[c][1], h: ys[r][1], row: r, rows }; });
  }

  // the full-frame shot at time t: which picture, where, how dark
  function fullShot(t) {
    if (t >= CLOSE0) { const k = clamp((t - CLOSE0) / (T_HOLD - CLOSE0)); return { key: 'look', r: FRAME, push: k, bright: lerp(1, 0.5, up(t, CLOSE0 + 0.6, 1.0)), on: 1 }; }
    for (const [key, t0, t1] of SHOTS) {
      if (t < t0 || t >= t1) continue;
      const k = clamp((t - t0) / (t1 - t0));
      if (key === 'clipf') { // the clip pushes in, then shrinks into its tile on the wall
        const s = ease((t - T_SHRINK[0]) / (T_SHRINK[1] - T_SHRINK[0]));
        return { key, r: lerpR(FRAME, cells[I_MOVING], s), push: k * (1 - s), bright: lerp(0.62, 1, s), on: t < T_SHRINK[1] ? 1 : 0 };
      }
      if (key === 'plate') return { key, r: FRAME, push: k, bright: 1.2, on: 1, focus: [0.66, 0.66], zoom: portrait ? 1.7 : 1.3 };
      return { key, r: FRAME, push: k, bright: 0.6, on: 1 };
    }
    return { on: 0 };
  }

  // the picture's window: a clip or sprite frame, or a crop, then cover-fit to the rectangle; zoom > 1 pushes in
  function windowOf(P, r, at, zoom = 1, focus = null) {
    let ox = 0, oy = 0, sx = 1, sy = 1, pa = P.aspect;
    if (P.sheet) { const [cols, rows, fr] = P.sheet, f = fr(at), cc = f % cols, ro = Math.floor(f / cols); sx = 1 / cols; sy = 1 / rows; ox = cc * sx; oy = 1 - (ro + 1) * sy; }
    if (P.crop) { const [u0, v0, u1, v1] = P.crop; ox = u0; sx = u1 - u0; oy = 1 - v1; sy = v1 - v0; pa = (P.aspect * sx) / sy; }
    if (!P.contain) { const ta2 = r.w / r.h;
      if (pa > ta2) { const f = ta2 / pa; ox += (sx * (1 - f)) / 2; sx *= f; } else { const f = pa / ta2; oy += sy * (1 - f) * (1 - (P.fy ?? 0.5)); sy *= f; } }
    if (zoom !== 1) {
      const f = 1 / zoom, nx = sx * f, ny = sy * f;
      // focus: the point of the picture (u, v from the top) to bring to the middle, kept inside the window
      const cx = focus ? clamp(focus[0], ox + nx / 2, ox + sx - nx / 2) : ox + sx / 2, cy = focus ? clamp(1 - focus[1], oy + ny / 2, oy + sy - ny / 2) : oy + sy / 2;
      ox = cx - nx / 2; oy = cy - ny / 2; sx = nx; sy = ny;
    }
    return [ox, oy, sx, sy];
  }

  // --- the words layer (canvas px; sizes in px at S = 720, times K) ---
  const font = (size, w = 600) => `${w} ${Math.round(size * K)}px ${FONT}`;
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function wrap(ctx, txt, maxW) {
    const words = txt.split(' '), out = []; let cur = '';
    for (const wd of words) { const t2 = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(t2).width > maxW) { out.push(cur); cur = wd; } else cur = t2; }
    if (cur) out.push(cur); return out;
  }
  // the label of a full-frame picture: a solid ink chip, navy words, 28 px, top right, below the top bar
  function pill(ctx, txt, a) {
    if (a <= 0) return;
    ctx.font = font(28); const h = 40 * K, pw = ctx.measureText(txt).width + 26 * K, x = W - 24 * K - pw, y = TOP + 8 * K;
    ctx.globalAlpha = a; ctx.fillStyle = INK; rr(ctx, x, y, pw, h, h / 2); ctx.fill();
    ctx.fillStyle = NAVY; ctx.textAlign = 'left'; ctx.fillText(txt, x + 13 * K, y + h - 11 * K);
  }
  function tag(ctx, x, y, a) { // the small "AI" corner tag
    ctx.font = font(24); const h = 30 * K, pw = ctx.measureText('AI').width + 14 * K;
    ctx.globalAlpha = a; ctx.fillStyle = INK; rr(ctx, x, y, pw, h, 6 * K); ctx.fill();
    ctx.fillStyle = NAVY; ctx.textAlign = 'left'; ctx.fillText('AI', x + 7 * K, y + 23 * K); return pw;
  }
  function door(ctx, cx, cy, dh, a) { // a closed door in ink: frame, panels, handle, floor line
    const dw = dh * 0.6, y0 = cy - dh / 2, x0 = cx - dw / 2;
    ctx.globalAlpha = a; ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * K; ctx.lineJoin = 'round';
    ctx.strokeRect(x0, y0, dw, dh); ctx.globalAlpha = a * 0.6; ctx.lineWidth = 1.5 * K;
    const ins = dw * 0.18; ctx.strokeRect(x0 + ins, y0 + ins, dw - ins * 2, dh * 0.34); ctx.strokeRect(x0 + ins, y0 + dh * 0.52, dw - ins * 2, dh * 0.34);
    ctx.globalAlpha = a; ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x0 + dw * 0.8, y0 + dh * 0.5, 3 * K, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x0 - dw * 0.35, y0 + dh); ctx.lineTo(x0 + dw * 1.35, y0 + dh); ctx.lineWidth = 2.5 * K; ctx.stroke();
  }
  // a dark gradient at one edge of a rectangle, for words on a picture (dir 1: from the top edge down)
  function shade(ctx, r, y, len, dir, a, top = 0.85) {
    const y1 = y + dir * len, gr = ctx.createLinearGradient(0, y, 0, y1);
    gr.addColorStop(0, `rgba(11,20,32,${top})`); gr.addColorStop(0.55, `rgba(11,20,32,${top * 0.6})`); gr.addColorStop(1, 'rgba(11,20,32,0)');
    ctx.globalAlpha = a; ctx.fillStyle = gr; ctx.fillRect(r.x, Math.min(y, y1), r.w, Math.abs(len));
  }
  // one line of runs [text, colour, size, alpha, weight], left aligned at x on baseline y, scaled down as one to fit maxW
  function line(ctx, runs, x, y, maxW, a = 1) {
    let tw = 0; for (const [txt, , size, , wt = 600] of runs) { ctx.font = font(size, wt); tw += ctx.measureText(txt).width; }
    const f = Math.min(1, maxW / tw); let cx = x;
    for (const [txt, col, size, ra = 1, wt = 600] of runs) {
      ctx.font = `${wt} ${Math.round(size * K * f)}px ${FONT}`; ctx.globalAlpha = a * ra; ctx.fillStyle = col; ctx.fillText(txt, cx, y); cx += ctx.measureText(txt).width;
    }
  }

  // the open: one full-frame picture per beat, with its one big number
  function drawOpen(ctx, t, shot) {
    if (t >= WALL0 + 0.1) return;
    const out = 1 - up(t, T_OPEN_OUT, 0.15), maxW = W - 2 * X0, key = shot.key;
    // a gentle dark sweep from the top behind the words, and the picture's label
    if (shot.on && t < T_SHRINK[0]) {
      shade(ctx, FRAME, 0, H * (key === 'plate' ? 0.3 : portrait ? 0.5 : 0.8), 1, 1, key === 'plate' ? 0.7 : 0.8);
      pill(ctx, PICS[key].label, 1);
    }
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    const y0 = TOP + (portrait ? 150 : 110) * K; // first baseline under the label
    if (key === 'plate') line(ctx, [['The question', INK, 60]], X0, y0, maxW, up(t, T_QLINE, 0.4));
    if (key === 'poster') {
      // twenty marks fill, then the 20 lands on "twenty"
      const n = 20, perRow = 10, s = (portrait ? 46 : 34) * K, gap = (portrait ? 14 : 12) * K;
      const my = y0 + (portrait ? 290 : 210) * K;
      for (let i = 0; i < n; i++) {
        const k = up(t, lerp(T_MARKS[0], T_MARKS[1], i / (n - 1)) - 0.1, 0.15), x = X0 + (i % perRow) * (s + gap), y = my + Math.floor(i / perRow) * (s + gap);
        ctx.globalAlpha = 0.9; ctx.strokeStyle = INK; ctx.lineWidth = 2 * K; ctx.strokeRect(x, y, s, s);
        ctx.globalAlpha = k; ctx.fillStyle = INK; ctx.fillRect(x, y, s, s);
      }
      const a = up(t, T_20 - 0.15, 0.25);
      line(ctx, [['20', INK, portrait ? 240 : 200]], X0, y0 + (portrait ? 190 : 140) * K, maxW, a);
      line(ctx, [['things we asked it for', INK, portrait ? 44 : 40]], X0, my + 2 * (s + gap) + 44 * K, maxW, up(t, T_MARKS[0], 0.3));
    }
    if (key === 'water') {
      line(ctx, [['A still, about', INK, 52]], X0, y0, maxW, up(t, T_STILL_IN, 0.3));
      const a = up(t, T_2 - 0.15, 0.25), ny = y0 + (portrait ? 260 : 200) * K;
      line(ctx, [['2', AMBER, portrait ? 280 : 210], [' credits', INK, portrait ? 76 : 64]], X0, ny, maxW, a);
    }
    if (key === 'clipf') {
      line(ctx, [['A clip', INK, 52]], X0, y0, maxW, out * up(t, T_CLIP_IN, 0.3));
      const a14 = out * up(t, T_14 - 0.15, 0.25), a80 = out * up(t, T_80 - 0.15, 0.25), ny = y0 + (portrait ? 250 : 190) * K;
      const big = portrait ? 210 : 190;
      line(ctx, [['14', CORAL, big, a14], [' to ', INK, big * 0.4, a80], ['80', CORAL, big, a80]], X0, ny, maxW, 1);
      line(ctx, [['credits', INK, portrait ? 76 : 64]], X0, ny + (portrait ? 96 : 80) * K, maxW, a14);
    }
  }

  // the wall: twenty tiles, eighteen lit; their names and small AI tags
  function drawWall(ctx, t) {
    if (t < T_SHRINK[0] || t >= CLOSE0) return;
    for (let i = 0; i < N; i++) {
      const d = TILES[i], r = cells[i], P = tiles[i].P;
      const lit = i === I_MOVING ? up(t, T_SHRINK[1] - 0.1, 0.3) : d.v === 'r' ? up(t, T_FILL_END, 0.35) : sstep((t - tFill(i)) / FILL);
      if (lit <= 0.01) continue;
      const pad = 10 * K, avail = r.w - 2 * pad;
      if (d.v === 'r') { ctx.globalAlpha = lit * 0.35; ctx.strokeStyle = INK; ctx.lineWidth = 1.5 * K; ctx.setLineDash([6 * K, 5 * K]); ctx.strokeRect(r.x + 4 * K, r.y + 4 * K, r.w - 8 * K, r.h - 8 * K); ctx.setLineDash([]); }
      if (d.v === 'i') door(ctx, r.x + r.w / 2, r.y + r.h * 0.58, Math.min(r.h * 0.4, 110 * K), lit);
      // the words, stacked from the top edge on a dark shade: AI tag (with the name beside it when it fits), name, state
      ctx.font = font(24); const nameW = ctx.measureText(d.name).width, tagW = P ? ctx.measureText('AI').width + 14 * K : 0;
      const beside = P && tagW + 8 * K + nameW <= avail;
      const nameLines = beside ? [d.name] : wrap(ctx, d.name, avail);
      const word = d.v === 'r' ? 'not run' : d.v === 'i' ? 'internal' : '';
      let y = r.y + pad; const lines = (P && !beside ? 1 : 0) + nameLines.length + (word ? 1 : 0);
      shade(ctx, r, r.y, (pad + 30 * K * lines + 40 * K), 1, lit * 0.95, 0.92);
      // a solid navy chip behind the words, so a picture's own text never runs into them
      ctx.font = font(24); const tw = Math.min(avail + 6 * K, Math.max(...nameLines.map((l) => ctx.measureText(l).width + (beside ? tagW + 8 * K : 0)), word ? ctx.measureText(word).width : 0, tagW)) + 12 * K;
      ctx.globalAlpha = lit * 0.9; ctx.fillStyle = NAVY; rr(ctx, r.x + pad - 6 * K, r.y + pad - 4 * K, tw, 30 * K * lines + 8 * K, 6 * K); ctx.fill();
      if (P) tag(ctx, r.x + pad, y, lit);
      ctx.globalAlpha = lit; ctx.fillStyle = INK; ctx.font = font(24); ctx.textAlign = 'left';
      if (beside) { ctx.fillText(d.name, r.x + pad + tagW + 8 * K, y + 23 * K); y += 30 * K; }
      else { if (P) y += 30 * K; nameLines.forEach((l) => { ctx.fillText(l, r.x + pad, y + 23 * K); y += 28 * K; }); }
      if (word) { ctx.globalAlpha = lit * 0.85; ctx.font = font(24, 400); ctx.fillText(word, r.x + pad, y + 25 * K); }
    }
    // "18 back" on a navy band across the wall, with the frame's one key line for the AI tags
    const ba = up(t, T_18 - 0.15, 0.25) * (1 - up(t, T_IN[0], 0.25));
    if (ba > 0) {
      // from just under the names of one row to the foot of the next, so no tile's words are cut in half
      const r1 = cells[portrait ? 4 : 5], r2 = cells[portrait ? 8 : 10], by = r1.y + 46 * K, bh = r2.y + r2.h - by;
      ctx.globalAlpha = ba * 0.97; ctx.fillStyle = NAVY; ctx.fillRect(0, by, W, bh);
      line(ctx, [['18', INK, portrait ? 220 : 170], [' back', INK, portrait ? 84 : 72]], X0, by + bh * 0.5 + (portrait ? 70 : 50) * K, W - 2 * X0, ba);
      line(ctx, [[W_KEY, INK, 28]], X0, by + bh - 28 * K, W - 2 * X0, ba);
    }
    // going in on the two never run: both grow from their tiles at once, SR-12 to the top half of the frame and SR-13
    // to the bottom half, each full width; one line "2 not run" lands on "Two", each card keeps only its name
    if (t >= T_IN[0]) {
      const k = ease((t - T_IN[0]) / (T_IN[1] - T_IN[0])), g = 3 * K, hh = (H - g) / 2;
      const dest = [{ x: 0, y: 0, w: W, h: hh }, { x: 0, y: hh + g, w: W, h: hh }];
      ctx.globalAlpha = k; ctx.fillStyle = NAVY; ctx.fillRect(0, 0, W, H);
      const wa = up(t, T_IN[1] - 0.1, 0.25);
      NOTRUN.forEach((i, j) => {
        const r = lerpR(cells[i], dest[j], k);
        ctx.globalAlpha = 1; ctx.fillStyle = j ? '#0f2033' : PANEL; ctx.fillRect(r.x, r.y, r.w, r.h);
        const ny = portrait ? (j ? H * 0.72 : H * 0.22) : (j ? H * 0.72 : H * 0.2);
        line(ctx, [[TILES[i].name, INK, portrait ? 72 : 60]], X0, ny, W - 2 * X0, wa);
      });
      const a2 = up(t, T_2NR - 0.15, 0.25), ny = H / 2 + (portrait ? 55 : 40) * K;
      // across the seam, on a navy strip: one line over both cards
      const sy0 = H / 2 - (portrait ? 140 : 100) * K, sy1 = H / 2 + (portrait ? 90 : 65) * K;
      ctx.globalAlpha = a2; ctx.fillStyle = NAVY; ctx.fillRect(0, sy0, W, sy1 - sy0);
      line(ctx, [['2', INK, portrait ? 220 : 150], [' not run', INK, portrait ? 92 : 80]], X0, ny, W - 2 * X0, a2);
    }
  }

  // the close: one picture, darkened, and the answer line by line on its words
  function drawClose(ctx, t) {
    if (t < CLOSE0) return;
    const pa = up(t, CLOSE0, 0.3), maxW = W - 2 * X0;
    // darker from the left and the top, where the words sit
    const g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(11,20,32,0.75)'); g.addColorStop(0.7, 'rgba(11,20,32,0.35)'); g.addColorStop(1, 'rgba(11,20,32,0.15)');
    ctx.globalAlpha = up(t, CLOSE0 + 0.6, 1.0); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    pill(ctx, W_IMG, pa);
    ctx.textAlign = 'left';
    if (portrait) {
      const y = TOP + 72 * K;
      line(ctx, [['The answer', INK, 44]], X0, y, maxW, up(t, T_ANSWER, 0.35));
      line(ctx, [['11', AMBER, 170], [' of 18', INK, 110]], X0, y + 200 * K, maxW, up(t, T_11 - 0.1, 0.25));
      line(ctx, [['usable', INK, 64]], X0, y + 272 * K, maxW, up(t, T_11 - 0.1, 0.25));
      line(ctx, [['326', INK, 130], [' credits', INK, 56]], X0, y + 420 * K, maxW, up(t, T_326 - 0.1, 0.25));
      line(ctx, [['Stills: ', INK, 88], ['yes.', AMBER, 88]], X0, y + 550 * K, maxW, up(t, T_STILLS - 0.1, 0.25));
      line(ctx, [['Clips: ', INK, 88], ['not yet.', CORAL, 88]], X0, y + 662 * K, maxW, up(t, T_CLIPS - 0.1, 0.25));
    } else {
      const y = TOP + 40 * K;
      line(ctx, [['The answer', INK, 36]], X0, y, maxW, up(t, T_ANSWER, 0.35));
      line(ctx, [['11', AMBER, 110], [' of 18 usable', INK, 84]], X0, y + 112 * K, maxW, up(t, T_11 - 0.1, 0.25));
      line(ctx, [['326', INK, 96], [' credits', INK, 56]], X0, y + 210 * K, maxW, up(t, T_326 - 0.1, 0.25));
      line(ctx, [['Stills: ', INK, 76], ['yes.', AMBER, 76]], X0, y + 304 * K, maxW, up(t, T_STILLS - 0.1, 0.25));
      line(ctx, [['Clips: ', INK, 76], ['not yet.', CORAL, 76]], X0, y + 394 * K, maxW, up(t, T_CLIPS - 0.1, 0.25));
    }
  }

  function drawWords(t, shot) {
    const ctx = hud; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H); ctx.textBaseline = 'alphabetic'; ctx.lineCap = 'butt';
    drawWall(ctx, t); drawOpen(ctx, t, shot); drawClose(ctx, t);
    ctx.globalAlpha = 1; hudTex.needsUpdate = true;
  }

  function render(time, w, h) {
    if (w !== W || h !== H) {
      W = w; H = h; layout(w, h); renderer.setSize(w, h, false); hudCv.width = w; hudCv.height = h;
      camera.left = 0; camera.right = w; camera.top = 0; camera.bottom = -h; camera.updateProjectionMatrix();
    }
    const t = reduced ? T_END : clamp(time, 0, T_END), ta = Math.min(t, T_HOLD);
    // the wall, under everything, only while it can be seen
    const wallOn = ta >= T_SHRINK[0] && ta < CLOSE0;
    tiles.forEach((tl, i) => {
      tl.m.visible = wallOn; if (!wallOn) return;
      const u = tl.u, P = tl.P, d = tl.d, r = cells[i];
      tl.m.position.set(r.x + r.w / 2, -(r.y + r.h / 2), 0); tl.m.scale.set(r.w, r.h, 1); u.size.value.set(r.w, r.h);
      const lit = i === I_MOVING ? 1 : d.v === 'r' ? 0 : sstep((ta - tFill(i)) / FILL);
      u.fill.value = P ? lit : 0; u.bright.value = d.v === 'r' ? 0.75 : 1;
      if (P) u.rect.value.set(...windowOf(P, r, ta));
    });
    // the one full-frame picture
    const shot = fullShot(ta); full.m.visible = !!shot.on;
    if (shot.on) {
      const P = PICS[shot.key], r = shot.r, u = full.u;
      full.m.position.set(r.x + r.w / 2, -(r.y + r.h / 2), 0); full.m.scale.set(r.w, r.h, 1); u.size.value.set(r.w, r.h);
      u.map.value = P.tex; u.cAspect.value = P.aspect; u.contain.value = 0; u.bright.value = shot.bright;
      u.rect.value.set(...windowOf(P, r, ta, (shot.zoom || 1) * (1 + 0.07 * sstep(shot.push)), shot.focus));
    }
    drawWords(ta, shot);
    renderer.render(scene, camera);
  }
  function dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
