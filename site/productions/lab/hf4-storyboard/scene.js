// Storyboard frames, v0.4 (vertical first): six storyboard frames for a scene of The story of Agile (Higgsfield trial T2,
// about two credits each), shown in action, large, one at a time, then gathered into the storyboard.
// [0.2, 10.4] the reel: each frame slides in at full width (portrait) for about 1.7 s with a slow push into the picture,
// its one "Image made by AI" pill inside, and under it a short line set by code naming its idea. Frame 4 arrives like the
// others, then is judged: it drains to grey and darkens, a coral stroke cuts its corner, "not usable".
// [10.4, 11.6] the gather: the last frame shrinks into its place and the five before it fly back in, so the six stand as
// one storyboard at the largest size that fits, numbered by code, each with its idea line under it. Five take the amber
// frame and tick of a usable result; frame 4 keeps its stroke.
// [12.1, 15] the brief: a thin teal line runs from frame 3 (the waterfall) to a sketch our code draws live beside it:
// steps, and dots of work that only ever fall one way. The frame briefs the code. The grid holds to the end.
// Every word is drawn here, never taken from a picture. Verdicts follow ledger.json T2 (higgsfield.c, 29 Nov 2026); the
// look follows design.md (design.c). A lab scene component (see ../harness.js). render(t) is a pure function of t.
// Apache-2.0.

export const meta = {
  id: 'hf4-storyboard',
  title: 'Higgsfield v0.4: storyboard frames, then the code they brief',
  beat: 'Six storyboard frames for a scene of The story of Agile, about two credits each, one by one and large; five of six worked; gathered into a storyboard, frame 3 briefs a sketch drawn by code.',
  seconds: 15,
  sources: [{ title: 'Higgsfield ledger (higgsfield.c): T2', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' }],
};

const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const INK = '#f4f1e8', AMBER = '#ffc857', CORAL = '#ff6b5e', NAVY = '#0b1420', TEAL = '#5fd0c5';
const W_IMG = 'Image made by AI', W_CODE = 'Drawn by code';

// the six frames, in the order of the scene. ok: the verdict in ledger.json T2. f: where the slow push heads (u, v from top).
const FRAMES = [
  { file: 't2-1-agile-spreads.webp', line: 'One method spreads', ok: true, f: [0.5, 0.42] },
  { file: 't2-2-methodology.webp', line: 'A shape guides many', ok: true, f: [0.55, 0.4] },
  { file: 't2-3-waterfall.webp', line: 'Work falls one way', ok: true, f: [0.3, 0.55] },
  { file: 't2-4-twice-a-year.webp', line: 'Shipping twice a year', ok: false, why: 'the crates do not read', f: [0.55, 0.45] },
  { file: 't2-5-solidifying.webp', line: 'The process sets hard', ok: true, f: [0.65, 0.45] },
  { file: 't2-6-breaking-out.webp', line: 'Breaking back out', ok: true, f: [0.42, 0.55] },
];
const N = 6, I_WATER = 2, I_BAD = 3, ASPECT = 960 / 543;

// timings, seconds
const T0 = 0.2, STEP = 1.7, SLIDE = 0.5, T_JUDGE = T0 + I_BAD * STEP + 0.85, JUDGE = 0.45;
const T_GATHER = 10.35, GATHER = 1.0, T_VERD = 11.35, T_LINE = 12.1, LINE = 0.45, T_SKETCH = 12.4, T_STEPS = 12.6, STEPS = 0.9, T_DOTS = 13.1;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const lerp = (a, b, k) => a + (b - a) * k;
const lerpR = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), w: lerp(a.w, b.w, k), h: lerp(a.h, b.h, k) });

// layouts in design px. Words stay above y 576 in landscape (bottom 20% clear) and 960 in portrait (bottom 25%).
// big: the frame in the reel; lineY: the idea line's baseline; grid: the six slots; sk: the sketch tile.
function layout(port) {
  if (port) {
    const tw = 340, th = 192, gx = 12, x0 = (720 - 2 * tw - gx) / 2, y0 = 34, pitch = th + 46;
    // column by column, so frame 3 ends the first column and the sketch sits right under it
    const grid = FRAMES.map((_, i) => ({ x: x0 + Math.floor(i / 3) * (tw + gx), y: y0 + (i % 3) * pitch, w: tw, h: th }));
    return { DW: 720, DH: 1280, port, big: { x: 0, y: 200, w: 720, h: 500 }, lineY: 790, whyY: 838, grid,
      sk: { x: x0, y: y0 + 3 * pitch + 6, w: 2 * tw + gx, h: 954 - (y0 + 3 * pitch + 6) } };
  }
  // three columns of frames and, as a fourth column the height of both rows, the sketch beside frame 3
  const tw = 288, th = tw / ASPECT, gx = 14, x0 = (1280 - 4 * tw - 3 * gx - 26) / 2, pitch = th + 48, y0 = (560 - (pitch + th + 30)) / 2;
  const grid = FRAMES.map((_, i) => ({ x: x0 + (i % 3) * (tw + gx), y: y0 + Math.floor(i / 3) * pitch, w: tw, h: th }));
  const skx = x0 + 3 * (tw + gx) + 26;
  return { DW: 1280, DH: 720, port, big: { x: 230, y: 28, w: 820, h: 820 / ASPECT }, lineY: 542, whyY: 542, grid,
    sk: { x: skx, y: y0, w: tw, h: pitch + th } };
}

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
// one frame: its picture cropped to fill the tile (rect = the window in the picture), rounded, can drain to grey and darken
const TILE_FS = `precision highp float;
uniform sampler2D map; uniform vec4 rect; uniform vec2 size; uniform float radius, alpha, sat, bright;
varying vec2 vUv;
float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main(){
  vec2 p = (vUv - 0.5) * size; float d = sdRound(p, size * 0.5, radius), inside = clamp(0.5 - d, 0.0, 1.0);
  vec3 col = texture2D(map, rect.xy + vUv * rect.zw).rgb;
  float g = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(g), col, sat) * bright;
  gl_FragColor = vec4(col, inside * alpha);
}`;

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(0, 1280, 0, -720, -10, 10);
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  const loader = new THREE.TextureLoader();
  const fix = (t) => { t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.colorSpace = THREE.NoColorSpace; return keep(t); };
  const texs = await Promise.all(FRAMES.map((f) => loader.loadAsync(new URL(`../hf-assets/${f.file}`, import.meta.url).href).then(fix)));

  // the dots of the sketch, seeded once (mulberry32, fixed seed)
  let seed = 0x5eed2a;
  const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  const DOTS = Array.from({ length: 34 }, () => ({ ph: rnd(), sp: 0.15 + rnd() * 0.07, dy: rnd() * 2 - 1, r: 3.2 + rnd() * 2.2 }));

  // background: the house navy gradient
  const quad = keep(new THREE.PlaneGeometry(2, 2)), unit = keep(new THREE.PlaneGeometry(1, 1));
  const bgU = { uRes: { value: new THREE.Vector2(1280, 720) } };
  const bg = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; uniform vec2 uRes;
      void main(){ vec2 uv = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uRes;
        vec3 col = mix(vec3(0.043, 0.078, 0.125), vec3(0.071, 0.149, 0.227), 0.6 * exp(-pow((uv.y - 0.4) / 0.55, 2.0)));
        gl_FragColor = vec4(col, 1.0); }` })));
  bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);

  const tiles = FRAMES.map((d, i) => {
    const u = { map: { value: texs[i] }, rect: { value: new THREE.Vector4(0, 0, 1, 1) }, size: { value: new THREE.Vector2(1, 1) },
      radius: { value: 6 }, alpha: { value: 0 }, sat: { value: 1 }, bright: { value: 1 } };
    const m = new THREE.Mesh(unit, keep(new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: TILE_FS, transparent: true, depthTest: false, depthWrite: false })));
    m.frustumCulled = false; scene.add(m); return { m, u };
  });

  // every word, frame and line: one canvas over the pictures, redrawn each frame
  const hudCv = document.createElement('canvas'), hud = hudCv.getContext('2d'), hudTex = keep(new THREE.CanvasTexture(hudCv));
  hudTex.minFilter = THREE.LinearFilter; hudTex.generateMipmaps = false; hudTex.colorSpace = THREE.NoColorSpace;
  const hudMesh = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: hudTex } },
    vertexShader: 'varying vec2 v; void main(){ v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 v; void main(){ gl_FragColor = texture2D(map, v); }' })));
  hudMesh.frustumCulled = false; hudMesh.renderOrder = 20; scene.add(hudMesh);

  let W = 0, H = 0, L = null, K = 1, OX = 0, OY = 0;
  const tIn = (i) => T0 + i * STEP;

  // a frame at time t: where it is, how far pushed in, how visible, judged, gathered, and its verdict mark
  function state(i, t) {
    const a = tIn(i), kIn = i === 0 ? 1 : ease((t - a) / SLIDE), kOut = i < N - 1 ? ease((t - a - STEP) / SLIDE) : 0;
    const big = L.big, dx = L.DW + 40;
    const reel = { x: big.x + (1 - kIn) * dx - kOut * dx, y: big.y, w: big.w, h: big.h };
    // the gather: the last frame shrinks into its place; the five before it come back in order, each drifting a short way
    // in from the left into its slot as it fades up, so the storyboard fills 1 to 6
    const g = L.grid[i], g0 = i === N - 1 ? T_GATHER : T_GATHER + 0.45 + i * 0.1, kg = ease((t - g0) / (i === N - 1 ? 0.8 : 0.6));
    const from = i === N - 1 ? reel : { x: g.x - 70, y: g.y, w: g.w, h: g.h };
    const r = kg > 0 ? lerpR(from, L.grid[i], kg) : reel;
    const push = sstep((t - a) / (STEP + SLIDE)) * (1 - kg);
    const vis = kg > 0 ? (i === N - 1 ? 1 : sstep(kg * 1.6)) : (i === 0 ? sstep(t / 0.35) : t >= a ? 1 : 0) * (kOut < 1 ? 1 : 0);
    const judge = FRAMES[i].ok ? 0 : sstep((t - T_JUDGE) / JUDGE);
    const verd = FRAMES[i].ok ? sstep((t - T_VERD - i * 0.12) / 0.4) : judge;
    return { r, push, vis, kg, judge, verd, kIn, kOut };
  }

  const font = (size, w = 600) => `${w} ${size}px ${FONT}`;
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  // design.md section 3: "made by AI" a solid ink pill with navy words; "Drawn by code" a teal outline pill, teal words
  function pill(ctx, x, yb, txt, a, code) {
    ctx.font = font(28); const tw = ctx.measureText(txt).width, h = 40, pw = tw + 26;
    ctx.globalAlpha = a; rr(ctx, x, yb - h, pw, h, h / 2);
    if (code) { ctx.fillStyle = 'rgba(11,20,32,0.8)'; ctx.fill(); ctx.strokeStyle = TEAL; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = TEAL; }
    else { ctx.fillStyle = INK; ctx.fill(); ctx.fillStyle = NAVY; }
    ctx.textAlign = 'left'; ctx.fillText(txt, x + 13, yb - 11);
  }
  function tick(ctx, x, y, s, a) { // an amber check mark in a small navy disc, top right
    ctx.globalAlpha = a; ctx.fillStyle = NAVY; ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(x - s * 0.48, y + s * 0.02); ctx.lineTo(x - s * 0.12, y + s * 0.38); ctx.lineTo(x + s * 0.5, y - s * 0.36); ctx.stroke(); ctx.lineCap = 'butt';
  }
  function number(ctx, r, i, a) { // the frame's number, set by code, in a navy square top left
    ctx.globalAlpha = a; ctx.fillStyle = 'rgba(11,20,32,0.88)'; rr(ctx, r.x + 8, r.y + 8, 38, 38, 6); ctx.fill();
    ctx.font = font(28); ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.fillText(String(i + 1), r.x + 27, r.y + 37);
  }

  // the sketch our code draws from frame 3: steps going down, and dots of work that only ever fall one way.
  // The path: along each step, off its edge, down to the next. A dot at phase p is at distance p along it.
  function sketch(ctx, t) {
    const s = L.sk, ka = sstep((t - T_SKETCH) / 0.4); if (ka <= 0) return;
    ctx.globalAlpha = ka; ctx.fillStyle = '#12263a'; rr(ctx, s.x, s.y, s.w, s.h, 6); ctx.fill();
    ctx.strokeStyle = 'rgba(95,208,197,0.35)'; ctx.lineWidth = 1.5; rr(ctx, s.x + 0.75, s.y + 0.75, s.w - 1.5, s.h - 1.5, 6); ctx.stroke();
    const nS = 4, padX = s.w * 0.08, top = s.y + s.h * 0.16, bot = s.y + s.h * (L.port ? 0.74 : 0.68);
    const sw = (s.w - 2 * padX) / nS, sh = (bot - top) / (nS - 1), pts = [];
    for (let j = 0; j < nS; j++) { const y = top + j * sh, x0 = s.x + padX + j * sw; pts.push([x0, y], [x0 + sw, y]); }
    pts.push([pts[pts.length - 1][0], s.y + s.h * 0.9]);
    // the steps draw themselves, left to right, in teal
    const seg = []; let tot = 0;
    for (let j = 1; j < pts.length; j++) { const l = Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]); seg.push(l); tot += l; }
    const kd = ease((t - T_STEPS) / STEPS) * tot;
    ctx.globalAlpha = ka; ctx.strokeStyle = TEAL; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); let acc = 0;
    for (let j = 1; j < pts.length && acc < kd; j++) { const k = clamp((kd - acc) / seg[j - 1]); ctx.lineTo(lerp(pts[j - 1][0], pts[j][0], k), lerp(pts[j - 1][1], pts[j][1], k)); acc += seg[j - 1]; }
    ctx.stroke(); ctx.lineCap = 'butt';
    // the dots: each rides the path at its own pace; a fall (a vertical piece) is quicker than a run, as water is
    const da = sstep((t - T_DOTS) / 0.5); if (da <= 0) return;
    const cost = seg.map((l, j) => (pts[j + 1][0] === pts[j][0] ? l * 0.45 : l)), cTot = cost.reduce((a, b) => a + b, 0);
    for (const d of DOTS) {
      const p = (d.ph + (t - T_DOTS) * d.sp) % 1; let c = p * cTot, j = 0;
      while (j < cost.length - 1 && c > cost[j]) { c -= cost[j]; j++; }
      const k = clamp(c / cost[j]), x = lerp(pts[j][0], pts[j + 1][0], k), y = lerp(pts[j][1], pts[j + 1][1], k) - 7 - d.dy * 2;
      const fade = sstep(p / 0.06) * (1 - sstep((p - 0.9) / 0.1));
      ctx.globalAlpha = da * fade * ka; ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x + (pts[j + 1][0] === pts[j][0] ? 6 : 0), y, d.r, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawWords(t) {
    const ctx = hud; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
    ctx.setTransform(K, 0, 0, K, OX, OY); ctx.textBaseline = 'alphabetic';
    const gk = ease((t - T_GATHER) / GATHER);

    // the reel: the idea line of the frame in view, set by code under it, its number in front, dim
    if (gk < 1) for (let i = 0; i < N; i++) {
      const s = state(i, t), off = Math.abs(s.r.x - L.big.x) / L.DW;
      const a = (1 - sstep(off / 0.22)) * s.vis * (1 - sstep((t - T_GATHER) / 0.35)); if (a <= 0.01 || s.kg > 0.5) continue;
      const cx = s.r.x + s.r.w / 2, d = FRAMES[i];
      ctx.font = font(L.port ? 56 : 52); const lw = ctx.measureText(d.line).width;
      ctx.font = font(L.port ? 56 : 52, 400); const nw = ctx.measureText(`${i + 1}`).width + 24;
      const x0 = cx - (lw + nw) / 2;
      ctx.textAlign = 'left'; ctx.globalAlpha = a * 0.55; ctx.fillStyle = INK; ctx.fillText(`${i + 1}`, x0, L.lineY);
      ctx.font = font(L.port ? 56 : 52); ctx.globalAlpha = a; ctx.fillText(d.line, x0 + nw, L.lineY);
      if (d.why && s.judge > 0) {
        if (L.port) { ctx.font = font(28, 400); ctx.textAlign = 'center'; ctx.globalAlpha = a * s.judge; ctx.fillText(d.why, cx, L.whyY); }
      }
    }

    for (let i = 0; i < N; i++) {
      const s = state(i, t), r = s.r, d = FRAMES[i]; if (s.vis <= 0.01) continue;
      const bigness = 1 - s.kg;
      // the verdicts: usable, an amber frame and tick; not usable, a coral stroke across the corner and the words
      if (d.ok && s.verd > 0) {
        ctx.globalAlpha = s.verd; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; rr(ctx, r.x + 1, r.y + 1, r.w - 2, r.h - 2, 5); ctx.stroke();
        tick(ctx, r.x + r.w - 20, r.y + 20, 13, s.verd);
      } else if (!d.ok && s.judge > 0) {
        const c = lerp(46, 120, bigness) * s.judge; ctx.globalAlpha = s.vis; ctx.strokeStyle = CORAL; ctx.lineWidth = lerp(5, 8, bigness); ctx.lineCap = 'round';
        const o = lerp(46, 120, bigness); ctx.beginPath(); ctx.moveTo(r.x + r.w - o, r.y + 4); ctx.lineTo(r.x + r.w - o + c * 0.95, r.y + 4 + c * 0.95); ctx.stroke(); ctx.lineCap = 'butt';
        ctx.globalAlpha = s.judge * s.vis; ctx.font = font(lerp(24, 40, bigness)); ctx.fillStyle = INK; ctx.textAlign = 'center';
        ctx.shadowColor = 'rgba(11,20,32,0.95)'; ctx.shadowBlur = 8; ctx.fillText('not usable', r.x + r.w / 2, r.y + r.h * 0.52); ctx.shadowBlur = 0;
        if (!L.port && bigness > 0.5) { ctx.globalAlpha = s.judge * s.vis * sstep((bigness - 0.5) / 0.3); ctx.font = font(28, 400); ctx.fillText(d.why, r.x + r.w / 2, r.y + r.h * 0.52 + 44); }
      }
      // the one label, inside, bottom left, 12 in
      pill(ctx, r.x + 12, r.y + r.h - 12, W_IMG, s.vis);
      // in the storyboard: the number and the idea line under the frame
      const ga = sstep((s.kg - 0.6) / 0.4);
      if (ga > 0) {
        number(ctx, r, i, ga);
        ctx.globalAlpha = ga; ctx.font = font(24, 400); ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.fillText(d.line, r.x + 2, r.y + r.h + 30);
      }
    }

    // frame 3 briefs the code: a thin teal line from it to the sketch, drawn as it goes
    const la = ease((t - T_LINE) / LINE);
    if (la > 0) {
      const g = L.grid[I_WATER], s = L.sk; let p0, p1;
      if (L.port) { const x = g.x + g.w - 40; p0 = [x, g.y + g.h]; p1 = [x, s.y]; }
      else { const y = g.y + g.h / 2; p0 = [g.x + g.w, y]; p1 = [s.x, y]; }
      ctx.globalAlpha = 1; ctx.strokeStyle = TEAL; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(lerp(p0[0], p1[0], la), lerp(p0[1], p1[1], la)); ctx.stroke();
      ctx.fillStyle = TEAL; ctx.beginPath(); ctx.arc(p0[0], p0[1], 4, 0, Math.PI * 2); ctx.fill();
    }
    sketch(ctx, t);
    const pa = sstep((t - T_SKETCH - 0.2) / 0.4);
    if (pa > 0) pill(ctx, L.sk.x + 12, L.sk.y + L.sk.h - 12, W_CODE, pa, true);
    ctx.globalAlpha = 1; hudTex.needsUpdate = true;
  }

  function render(time, w, h) {
    if (w !== W || h !== H) {
      W = w; H = h; L = layout(h > w); renderer.setSize(w, h, false); hudCv.width = w; hudCv.height = h;
      K = Math.min(w / L.DW, h / L.DH); OX = (w - L.DW * K) / 2; OY = (h - L.DH * K) / 2;
      camera.left = -OX / K; camera.right = (w - OX) / K; camera.top = OY / K; camera.bottom = -(h - OY) / K; camera.updateProjectionMatrix();
      bgU.uRes.value.set(w, h);
    }
    const t = reduced ? 14.6 : clamp(time, 0, meta.seconds);
    const focus = sstep((t - T_LINE) / 0.6);
    tiles.forEach((tl, i) => {
      const s = state(i, t), u = tl.u, r = s.r, d = FRAMES[i];
      tl.m.position.set(r.x + r.w / 2, -(r.y + r.h / 2), 0); tl.m.scale.set(r.w, r.h, 1); u.size.value.set(r.w, r.h);
      tl.m.renderOrder = i === N - 1 && s.kg > 0 ? 3 : (s.kOut > 0 && s.kOut < 1 ? 1 : 2);
      u.radius.value = lerp(6, 4, s.kg); u.alpha.value = s.vis;
      u.sat.value = lerp(1, 0.25, s.judge);
      u.bright.value = lerp(1, 0.45, s.judge) * (i === I_WATER ? 1 : lerp(1, 0.72, focus));
      // cover: crop the picture to the tile's shape, then the slow push: a window 8% smaller, drifting to the focus point
      const ta = r.w / r.h; let sx = 1, sy = 1;
      if (ASPECT > ta) sx = ta / ASPECT; else sy = ASPECT / ta;
      const z = 1 - 0.09 * s.push; sx *= z; sy *= z;
      const fx = lerp(0.5, d.f[0], s.push), fy = lerp(0.5, d.f[1], s.push);
      const ox = clamp(fx - sx / 2, 0, 1 - sx), oy = clamp(1 - fy - sy / 2, 0, 1 - sy);
      u.rect.value.set(ox, oy, sx, sy);
    });
    drawWords(t);
    renderer.render(scene, camera);
  }
  function dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
