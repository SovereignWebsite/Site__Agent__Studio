// The wall, v0.2: the opening, the wall and the close of the Higgsfield showreel, as one 21 second component the film
// plays in three spans, each of which reads on its own.
// [0,7] "open": the point first. Two large tiles side by side (stacked in portrait): the still that cost 2 credits and
// the failed clip that cost 80, playing. Under each a cost line on one scale (the still's is a stub, the clip's runs the
// tile's width) and the number counting up to it. From 4.5 s both tiles shrink into their places in the wall as the
// other nineteen slots fade up, so the span ends on the wall arriving.
// [7,13] "wall": every tile fills with what came back, in the order we asked, 0.3 s each: pictures fade up, clips
// start playing, and the requests that brought back nothing show what they are (kept internal, not run, internal).
// [13,21] "close": the verdicts land tile by tile. Usable: an amber frame and tick. Not usable: the picture drains to
// grey and darkens, the clip stops, a coral stroke cuts its corner. Then over the wall the verdict in two lines and the
// count at the floor; the last 1.5 s hold still.
// Every word is drawn here, never taken from a picture. Statuses follow ledger.json (higgsfield.c, 29 Nov 2026); the
// look follows design.md (design.c). A lab scene component (see ../harness.js). render(t) is a pure function of t.
// Apache-2.0.

export const meta = {
  id: 'hf4-wall',
  title: 'Higgsfield v0.2: a still against a clip, the wall, the verdict',
  beat: 'A still costs 2 credits and a failed clip 80; both shrink into a wall of the twenty things we asked one AI service for; each tile fills with what came back; then the verdicts: eleven of seventeen usable, stills yes, clips not yet.',
  seconds: 21,
  sources: [
    { title: 'Higgsfield ledger (higgsfield.c)', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' },
    { title: 'Design (design.c)', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield-showreel/design.md' },
  ],
};

const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const INK = '#f4f1e8', AMBER = '#ffc857', CORAL = '#ff6b5e', NAVY = '#0b1420', PANEL = '#12263a';
const W_IMG = 'Image made by AI', W_VID = 'Video made by AI', W_KEY = 'AI = image or video made by AI';

// the twenty requests in the order we asked. v: u usable, n not usable, i internal, r not run (ledger.json).
// pic: which picture fills it; k: 'kept' marks the three usable results kept internal (no picture, amber frame).
const TILES = [
  { name: 'Plate', v: 'u', pic: 'plate' }, { name: 'Storyboard', v: 'u', pic: 'water' }, { name: 'Mist loop', v: 'u', pic: 'mist' },
  { name: 'Poster', v: 'u', pic: 'poster' }, { name: 'Plate again', v: 'n', pic: 'sr01' }, { name: 'Infographic', v: 'u', pic: 'sr02' },
  { name: 'Poster with title', v: 'u', pic: 'sr03' }, { name: 'Icons', v: 'u', pic: 'icons' }, { name: 'Moving plate', v: 'n', pic: 'sr05' },
  { name: 'Loop', v: 'n', pic: 'sr06' }, { name: 'Camera move', v: 'n', pic: 'sr07' }, { name: 'Stinger', v: 'n', pic: 'sr08' },
  { name: 'Presenter', v: 'i' }, { name: 'Sprite', v: 'u', pic: 'sprite' }, { name: '3D model', v: 'u', pic: 'model' },
  { name: 'Motion graphics', v: 'r' }, { name: 'Explainer', v: 'r' }, { name: 'Finishing', v: 'n', pic: 'sr14' },
  { name: 'Our look', v: 'u', pic: 'look' }, { name: 'Infographic 2', v: 'u', pic: 'sr16' },
];
const N = TILES.length, I_PLATE = 0, I_MOVING = 8;

// timings, seconds
const T_COUNT = [0.5, 2.3], T_SHRINK = [4.5, 6.4], T_SLOTS = 4.9, T_KEY = 6.0;
const T_FILL0 = 7.05, T_FILL_STEP = 0.29, FILL = 0.3;
const T_VERD0 = 13.3, T_VERD_STEP = 0.22, VERD = 0.4, T_WORDS = 17.9, T_COUNTLINE = 18.6, T_STILL = 19.5;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const lerp = (a, b, k) => a + (b - a) * k;
const lerpR = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), w: lerp(a.w, b.w, k), h: lerp(a.h, b.h, k) });

// where everything sits, in design pixels. Words stay above y 576 in landscape (bottom 20% clear) and 960 in portrait.
const LAY = {
  land: { DW: 1280, DH: 720, cols: 5, tw: 208, th: 117, gx: 4, gy: 4, pad: 8, px: 104, py: 62, nameIn: true, keyY: 44,
    big: [{ x: 50, y: 74, w: 570, h: 320.6 }, { x: 660, y: 74, w: 570, h: 320.6 }], barDy: 20, rowDy: 92 },
  port: { DW: 720, DH: 1280, cols: 4, tw: 168, th: 94.5, gx: 3.4, gy: 62, pad: 8, px: 10.9, py: 124, nameIn: false, keyY: 92,
    big: [{ x: 80, y: 52, w: 560, h: 315 }, { x: 80, y: 492, w: 560, h: 315 }], barDy: 18, rowDy: 88 },
};

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
// one tile: its picture (or a sprite frame) cropped to fill it, or fitted by height on navy; can drain to grey and darken
const TILE_FS = `precision highp float;
uniform sampler2D map; uniform vec4 rect; uniform vec2 size; uniform float radius, alpha, sat, bright, contain, cAspect, fill;
varying vec2 vUv;
float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main(){
  vec2 p = (vUv - 0.5) * size; float d = sdRound(p, size * 0.5, radius), inside = clamp(0.5 - d, 0.0, 1.0);
  vec2 q = vUv; float inPic = 1.0;
  if (contain > 0.5) { q.x = (q.x - 0.5) * (size.x / size.y) / cAspect + 0.5; inPic = step(0.0, q.x) * step(q.x, 1.0); }
  vec4 tex = texture2D(map, rect.xy + clamp(q, 0.0, 1.0) * rect.zw);
  vec3 base = vec3(0.071, 0.149, 0.227);
  vec3 col = mix(base * 0.62, mix(base, tex.rgb, tex.a * inPic), fill);
  float g = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(g), col, sat) * bright;
  gl_FragColor = vec4(col, inside * alpha);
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
    loadTex('t1-2-plate.webp'), loadTex('t2-waterfall.webp'), loadTex('t3-mist-sheet-480.webp'), loadTex('t4-poster.webp'),
    loadTex('sr01-plate.webp'), loadSvg('sr04-icons.svg'), loadTex('sr05-sheet-480.webp'), loadTex('sr06-sheet-480.webp'),
    loadTex('sr08-sheet-480.webp'), loadTex('sr10-lantern-sprite-16x1.webp'), loadTex('sr10-lantern-source.webp'),
    loadTex('sr14-angle.webp'), loadTex('sr15-our-look.webp'),
    loadTex('sr02-infographic.webp'), loadTex('sr03-poster-title.webp'), loadTex('sr16-infographic.webp'), loadTex('sr07-sheet-480.webp')]);
  // a clip sheet: 6x4, 24 frames over the clip's own length (manifest frame_at_t), looping on t
  const clip = (secs) => [6, 4, 24, (t) => Math.floor(((t % secs) / secs) * 24) % 24];
  // aspect: of one frame; crop: a fixed window in the picture (u0, v0 from the top, u1, v1) to keep its grey out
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
    sprite: { tex: sprite, label: W_IMG, aspect: 1, contain: true, sheet: [16, 1, 16, (t) => Math.floor(t * 10) % 16] },
    // the 3D model's source still, cropped inside the lantern's paper so its grey background stays out of frame
    model: { tex: lantern, label: W_IMG, aspect: 1, crop: [0.33, 0.43, 0.67, 0.62] },
    sr14: { tex: sr14, label: W_IMG, aspect: 640 / 361 },
    look: { tex: look, label: W_IMG, aspect: 1280 / 723 },
    sr02: { tex: sr02, label: W_IMG, aspect: 1080 / 1341 },
    sr03: { tex: sr03, label: W_IMG, aspect: 1200 / 624 },
    sr16: { tex: sr16, label: W_IMG, aspect: 1080 / 1350 },
  };
  const blank = keep(new THREE.DataTexture(new Uint8Array([18, 38, 58, 255]), 1, 1)); blank.needsUpdate = true;

  // the background and the wall's one panel: navy gradient, one #12263a panel with a 12 px radius
  const quad = keep(new THREE.PlaneGeometry(2, 2)), unit = keep(new THREE.PlaneGeometry(1, 1));
  const bgU = { uRes: { value: new THREE.Vector2(1280, 720) }, uPanel: { value: new THREE.Vector4() }, uPanelA: { value: 0 }, uK: { value: 1 } };
  const bg = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; uniform vec2 uRes; uniform vec4 uPanel; uniform float uPanelA, uK;
      float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
      void main(){
        vec2 f = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y), uv = f / uRes;
        vec3 col = mix(vec3(0.043, 0.078, 0.125), vec3(0.071, 0.149, 0.227), 0.6 * exp(-pow((uv.y - 0.42) / 0.55, 2.0)));
        vec2 c = uPanel.xy + uPanel.zw * 0.5; float d = sdRound(f - c, uPanel.zw * 0.5, 12.0 * uK);
        col = mix(col, vec3(0.071, 0.149, 0.227), clamp(0.5 - d, 0.0, 1.0) * uPanelA);
        gl_FragColor = vec4(col, 1.0); }` })));
  bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);

  const tiles = TILES.map((d, i) => {
    const P = d.pic ? PICS[d.pic] : null;
    const u = { map: { value: P ? P.tex : blank }, rect: { value: new THREE.Vector4(0, 0, 1, 1) }, size: { value: new THREE.Vector2(1, 1) },
      radius: { value: 3 }, alpha: { value: 0 }, fill: { value: 0 }, sat: { value: 1 }, bright: { value: 1 }, contain: { value: P && P.contain ? 1 : 0 }, cAspect: { value: P ? P.aspect : 1 } };
    const m = new THREE.Mesh(unit, keep(new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: TILE_FS, transparent: true, depthTest: false, depthWrite: false })));
    m.frustumCulled = false; m.renderOrder = i === I_PLATE || i === I_MOVING ? 2 : 1; scene.add(m);
    return { d, P, m, u };
  });

  // all the words, frames and marks: one canvas over the picture, redrawn each frame
  const hudCv = document.createElement('canvas'), hud = hudCv.getContext('2d'), hudTex = keep(new THREE.CanvasTexture(hudCv));
  hudTex.minFilter = THREE.LinearFilter; hudTex.generateMipmaps = false; hudTex.colorSpace = THREE.NoColorSpace;
  const hudMesh = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: hudTex } },
    vertexShader: 'varying vec2 v; void main(){ v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 v; void main(){ gl_FragColor = texture2D(map, v); }' })));
  hudMesh.frustumCulled = false; hudMesh.renderOrder = 20; scene.add(hudMesh);

  let W = 0, H = 0, L = null, K = 1, OX = 0, OY = 0, cells = [], panel = null;
  const cellOf = (i) => { const c = i % L.cols, r = Math.floor(i / L.cols), x0 = L.px + L.pad, y0 = L.py + L.pad;
    return { x: x0 + c * (L.tw + L.gx), y: y0 + r * (L.th + L.gy), w: L.tw, h: L.th }; };

  const tFill = (i) => T_FILL0 + i * T_FILL_STEP, tVerd = (i) => T_VERD0 + i * T_VERD_STEP;
  const shrinkK = (t) => ease((t - T_SHRINK[0]) / (T_SHRINK[1] - T_SHRINK[0]));

  // a tile at time t: where it is, how much of its slot and its picture show, and its verdict so far
  function state(i, t) {
    const d = TILES[i], hero = i === I_PLATE ? 0 : i === I_MOVING ? 1 : -1;
    const s = { r: cells[i], slot: 0, pic: 0, verd: 0, hero, big: 0, clipT: t };
    if (hero >= 0) {
      const k = shrinkK(t); s.r = lerpR(L.big[hero], cells[i], k); s.big = 1 - k; s.slot = 1; s.pic = sstep(t / 0.35);
    } else {
      s.slot = sstep((t - T_SLOTS - i * 0.04) / 0.45);
      s.pic = sstep((t - tFill(i)) / FILL);
    }
    s.verd = sstep((t - tVerd(i)) / VERD);
    // a clip that is judged not usable stops where it is
    if (d.v === 'n' && PICS[d.pic] && PICS[d.pic].sheet) s.clipT = Math.min(t, tVerd(i));
    return s;
  }

  // --- drawing helpers for the words layer (design px; the context carries the K scale) ---
  const font = (size, w = 600) => `${w} ${size}px ${FONT}`;
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function lines(ctx, txt, maxW) {
    if (ctx.measureText(txt).width <= maxW) return [txt];
    const w = txt.split(' '); let best = null;
    for (let j = 1; j < w.length; j++) { const a = w.slice(0, j).join(' '), b = w.slice(j).join(' '), m = Math.max(ctx.measureText(a).width, ctx.measureText(b).width); if (!best || m < best.m) best = { m, l: [a, b] }; }
    return best ? best.l : [txt];
  }
  // the label pill: solid ink, navy words, 28 px (big tiles); the AI corner tag on the small tiles
  function pill(ctx, x, yb, txt, a) {
    ctx.font = font(28); const tw = ctx.measureText(txt).width, h = 40, pw = tw + 26;
    ctx.globalAlpha = a; ctx.fillStyle = INK; rr(ctx, x, yb - h, pw, h, h / 2); ctx.fill();
    ctx.fillStyle = NAVY; ctx.textAlign = 'left'; ctx.fillText(txt, x + 13, yb - 11);
  }
  function tag(ctx, x, y, a) {
    ctx.font = font(24); const tw = ctx.measureText('AI').width, h = 30, pw = tw + 14;
    ctx.globalAlpha = a; ctx.fillStyle = INK; rr(ctx, x, y, pw, h, 6); ctx.fill();
    ctx.fillStyle = NAVY; ctx.textAlign = 'left'; ctx.fillText('AI', x + 7, y + 23);
  }
  function tick(ctx, x, y, s, a) { // an amber check mark in a small navy disc, top right
    ctx.globalAlpha = a; ctx.fillStyle = NAVY; ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(x - s * 0.48, y + s * 0.02); ctx.lineTo(x - s * 0.12, y + s * 0.38); ctx.lineTo(x + s * 0.5, y - s * 0.36); ctx.stroke();
  }
  function door(ctx, r, a) { // a closed door in ink: frame, panels, handle
    const dh = r.h * 0.36, dw = dh * 0.6, cx = r.x + r.w / 2, y0 = r.y + r.h * 0.09, x0 = cx - dw / 2;
    ctx.globalAlpha = a; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.lineJoin = 'round';
    ctx.strokeRect(x0, y0, dw, dh); ctx.globalAlpha = a * 0.6; ctx.lineWidth = 1.5;
    const ins = dw * 0.18; ctx.strokeRect(x0 + ins, y0 + ins, dw - ins * 2, dh * 0.34); ctx.strokeRect(x0 + ins, y0 + dh * 0.52, dw - ins * 2, dh * 0.34);
    ctx.globalAlpha = a; ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x0 + dw * 0.8, y0 + dh * 0.5, 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x0 - dw * 0.35, y0 + dh); ctx.lineTo(x0 + dw * 1.35, y0 + dh); ctx.lineWidth = 2; ctx.stroke();
  }

  // how far a slot is still covered by one of the two big tiles on their way in (its name waits until they pass)
  function covered(r, t) {
    let c = 0;
    for (const j of [I_PLATE, I_MOVING]) { const h = state(j, t); if (h.big < 0.02) continue; const b = h.r;
      const ox = Math.max(0, Math.min(r.x + r.w, b.x + b.w) - Math.max(r.x, b.x)), oy = Math.max(0, Math.min(r.y + r.h, b.y + b.h) - Math.max(r.y, b.y));
      c = Math.max(c, clamp((3 * ox * oy) / (r.w * r.h))); }
    return c;
  }
  function drawWords(t) {
    const ctx = hud; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
    ctx.setTransform(K, 0, 0, K, OX, OY); ctx.textBaseline = 'alphabetic'; ctx.lineCap = 'butt';
    const portrait = !L.nameIn, sh = shrinkK(t);

    // the frame's one key line for the small tiles' AI tags
    const ka = sstep((t - T_KEY) / 0.5);
    if (ka > 0) { ctx.globalAlpha = ka; ctx.font = font(28); ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.fillText(W_KEY, L.DW / 2, L.keyY); }

    // the open: cost lines on one scale and the numbers counting up to them, under the two big tiles
    const oa = 1 - sstep((t - T_SHRINK[0]) / 0.45);
    if (oa > 0) {
      const kc = ease((t - T_COUNT[0]) / (T_COUNT[1] - T_COUNT[0])), spend = 80 * kc;
      [[2, AMBER, 'still', false], [80, CORAL, 'clip', true]].forEach(([cost, col, word, dashed], j) => {
        const b = L.big[j], v = Math.min(cost, spend), by = b.y + b.h + L.barDy, len = Math.max(3, (b.w * v) / 80);
        ctx.globalAlpha = oa * sstep((t - 0.3) / 0.3); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.setLineDash(dashed ? [14, 8] : []);
        ctx.beginPath(); ctx.moveTo(b.x, by); ctx.lineTo(b.x + len, by); ctx.stroke(); ctx.setLineDash([]);
        const yb = b.y + b.h + L.rowDy; ctx.globalAlpha = oa * sstep((t - 0.35) / 0.4);
        ctx.font = font(64); ctx.fillStyle = col; ctx.textAlign = 'left'; const num = String(Math.round(v)); ctx.fillText(num, b.x, yb);
        const nw = ctx.measureText(dashed ? '80' : '2').width;
        ctx.font = font(24); ctx.fillStyle = INK; ctx.fillText(word, b.x + nw + 16, yb);
      });
    }

    for (let i = 0; i < N; i++) {
      const d = TILES[i], s = state(i, t), r = s.r, P = tiles[i].P; if (s.slot <= 0.01) continue;
      if (t >= T_WORDS + 0.5 && (portrait ? i >= 8 && i <= 11 : [10, 11, 12, 15, 16, 17].includes(i))) continue; // under the verdict box
      const small = 1 - s.big;
      // placeholders and the closed door: what came back was nothing to show
      if (!P) {
        const pa = s.pic * s.slot;
        if (pa > 0.01) {
          if (d.v === 'i') { door(ctx, r, pa); }
          else { ctx.globalAlpha = pa * 0.35; ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.setLineDash([6, 5]); rr(ctx, r.x + 1.5, r.y + 1.5, r.w - 3, r.h - 3, 3); ctx.stroke(); ctx.setLineDash([]); }
          const word = d.v === 'i' ? 'internal' : d.v === 'r' ? 'not run' : 'kept internal';
          const wy = d.v === 'i' ? r.y + r.h * 0.67 : (L.nameIn ? r.y + r.h * 0.46 : r.y + r.h * 0.58);
          ctx.globalAlpha = pa * (d.v === 'r' ? 0.8 : 1); ctx.font = font(24, 400); ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.fillText(word, r.x + r.w / 2, wy);
        }
      }
      // the verdicts
      const va = s.verd;
      if (va > 0) {
        if (d.v === 'u') {
          ctx.globalAlpha = va; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; rr(ctx, r.x + 1, r.y + 1, r.w - 2, r.h - 2, 3); ctx.stroke();
          tick(ctx, r.x + r.w - 17, r.y + 17, 12, va);
        } else if (d.v === 'n') {
          const c = 46 * va; ctx.globalAlpha = 1; ctx.strokeStyle = CORAL; ctx.lineWidth = 5; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(r.x + r.w - 46, r.y + 3); ctx.lineTo(r.x + r.w - 46 + c * 0.93, r.y + 3 + c * 0.93); ctx.stroke(); ctx.lineCap = 'butt';
          ctx.globalAlpha = va; ctx.font = font(24); ctx.fillStyle = INK; ctx.textAlign = 'center';
          ctx.shadowColor = 'rgba(11,20,32,0.95)'; ctx.shadowBlur = 6; ctx.fillText('not usable', r.x + r.w / 2, r.y + (L.nameIn ? r.h * 0.48 : r.h * 0.58)); ctx.shadowBlur = 0;
        }
      }
      // the label: the full pill while the tile is large, the AI tag once it is in the wall
      if (P) {
        if (s.big > 0.01) pill(ctx, r.x + 12, r.y + r.h - 12, P.label, s.pic * sstep((s.big - 0.55) / 0.3));
        const tA = s.hero >= 0 ? sstep((t - T_KEY) / 0.5) : s.pic;
        if (tA > 0.01 && small > 0.9) tag(ctx, r.x + 6, r.y + 6, tA);
      }
      // the name: inside along the bottom in landscape, under the tile in portrait
      const na = s.slot * small * (s.hero >= 0 ? 1 : 1 - covered(r, t));
      if (na > 0.01) {
        ctx.font = font(24); ctx.textAlign = 'left'; ctx.fillStyle = INK;
        if (L.nameIn) {
          if (P && s.pic > 0) { const g = ctx.createLinearGradient(0, r.y + r.h - 44, 0, r.y + r.h); g.addColorStop(0, 'rgba(11,20,32,0)'); g.addColorStop(1, 'rgba(11,20,32,0.85)');
            ctx.globalAlpha = na * s.pic; ctx.fillStyle = g; ctx.fillRect(r.x, r.y + r.h - 44, r.w, 44); ctx.fillStyle = INK; }
          ctx.globalAlpha = na; ctx.shadowColor = 'rgba(11,20,32,0.9)'; ctx.shadowBlur = 4; ctx.fillText(d.name, r.x + 9, r.y + r.h - 10); ctx.shadowBlur = 0;
        } else {
          const ln = lines(ctx, d.name, r.w - 4); ctx.globalAlpha = na;
          ln.forEach((l, j) => ctx.fillText(l, r.x + 2, r.y + r.h + 25 + j * 26));
        }
      }
    }

    // the close: the verdict over the wall, on a navy scrim so the frames around it still read
    const wa = sstep((t - T_WORDS) / 0.5), ca = sstep((t - T_COUNTLINE) / 0.5);
    if (wa > 0) {
      // the box sits exactly over whole tiles, so no tile is cut: in portrait the row of clips (all not usable or not
      // run), in landscape the first three of the last two rows (none usable): all eleven amber frames stay in view
      let bx, by, bw, bh, fs, lh;
      if (portrait) { const a = cells[8]; bx = panel.x + 4; bw = panel.w - 8; by = a.y - 4; bh = cells[12].y - 4 - by; fs = 52; lh = 56; }
      else { const a = cells[10], b = cells[17]; bx = a.x - 2; bw = b.x + b.w + 2 - bx; by = a.y - 2; bh = b.y + b.h + 2 - by; fs = 60; lh = 68; }
      const cx = bx + bw / 2, top = by + (bh - (fs + lh + 40)) / 2 + fs * 0.86;
      ctx.globalAlpha = wa * 0.98; ctx.fillStyle = NAVY; rr(ctx, bx, by, bw, bh, 8); ctx.fill();
      ctx.font = font(fs); ctx.textAlign = 'center'; ctx.globalAlpha = wa;
      ctx.fillStyle = AMBER; ctx.fillText('Stills: yes.', cx, top);
      ctx.globalAlpha = sstep((t - T_WORDS - 0.35) / 0.5); ctx.fillStyle = CORAL; ctx.fillText('Clips: not yet.', cx, top + lh);
      if (ca > 0) { ctx.globalAlpha = ca; ctx.font = font(24, 400); ctx.fillStyle = INK; ctx.fillText('11 of 18 usable \u00b7 326 credits', cx, top + lh + 40); }
    }
    ctx.globalAlpha = 1; hudTex.needsUpdate = true;
  }

  function render(time, w, h) {
    if (w !== W || h !== H) {
      W = w; H = h; L = h > w ? LAY.port : LAY.land; renderer.setSize(w, h, false); hudCv.width = w; hudCv.height = h;
      K = Math.min(w / L.DW, h / L.DH); OX = (w - L.DW * K) / 2; OY = (h - L.DH * K) / 2;
      camera.left = -OX / K; camera.right = (w - OX) / K; camera.top = OY / K; camera.bottom = -(h - OY) / K; camera.updateProjectionMatrix();
      cells = TILES.map((_, i) => cellOf(i));
      const last = cells[N - 1];
      panel = { x: L.px, y: L.py, w: L.cols * L.tw + (L.cols - 1) * L.gx + 2 * L.pad, h: last.y + last.h + (L.nameIn ? L.pad : 60) - L.py };
      bgU.uRes.value.set(w, h); bgU.uK.value = K; bgU.uPanel.value.set(OX + panel.x * K, OY + panel.y * K, panel.w * K, panel.h * K);
    }
    const t = reduced ? 20.5 : clamp(time, 0, meta.seconds), ta = Math.min(t, T_STILL);
    bgU.uPanelA.value = sstep((t - T_SLOTS + 0.2) / 0.6);
    tiles.forEach((tl, i) => {
      const s = state(i, ta), u = tl.u, P = tl.P, d = tl.d, r = s.r;
      tl.m.position.set(r.x + r.w / 2, -(r.y + r.h / 2), 0); tl.m.scale.set(r.w, r.h, 1); u.size.value.set(r.w, r.h);
      u.radius.value = lerp(3, 10, s.big);
      // the slot is a darker navy recess until its picture arrives; a not usable picture drains and darkens
      const nv = d.v === 'n' ? s.verd : 0, rv = d.v === 'r' ? s.verd : 0;
      u.alpha.value = s.slot; u.sat.value = lerp(1, 0.25, nv); u.fill.value = P ? s.pic : 0; u.bright.value = lerp(1, 0.45, nv) * lerp(1, 0.8, rv);
      if (!P) return;
      let ox = 0, oy = 0, sx = 1, sy = 1;
      if (P.sheet) { const [cols, rows, , at] = P.sheet, f = at(s.clipT), cc = f % cols, ro = Math.floor(f / cols); sx = 1 / cols; sy = 1 / rows; ox = cc * sx; oy = 1 - (ro + 1) * sy; }
      if (P.crop) { const [u0, v0, u1, v1] = P.crop; ox = u0; sx = u1 - u0; oy = 1 - v1; sy = v1 - v0; }
      else if (!P.contain) { const ta2 = r.w / r.h, pa = P.aspect;
        if (pa > ta2) { const f = ta2 / pa; ox += sx * (1 - f) / 2; sx *= f; } else { const f = pa / ta2; oy += sy * (1 - f) / 2; sy *= f; } }
      u.rect.value.set(ox, oy, sx, sy);
    });
    drawWords(ta);
    renderer.render(scene, camera);
  }
  function dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
