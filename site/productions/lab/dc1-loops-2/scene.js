// Beat 2 of the data-centres film 1, "Explore, don't run it forever" (12 s, horizontal first). 0 to 5 s: faint teal
// trails wander across a dark map, each starting at a faint amber speck (a little power used); most stop part way, one
// closes its loop and is lifted into a small card, with a loop arrow and a small amber meter. From 5 s the SAME card is
// copied: 1, 2, 4, 8 ... each copy sliding out from under the one it copies, every card running the same loop in step,
// until the frame is full; one big total meter climbs beside them (no number: the doubling is an illustration, not a
// figure). Dinis Cruz's words arrive as a quote with his name. End state: a full wall of identical loops, the meter
// pegged, the quote over it. v0.2 (the creative director): the copies lie loose, like papers, not shelving: each card
// keeps its own small fixed offset and tilt (fixed-seed), so the wall never reads as a tight grid or as racks.
// render(t) is a pure function of t; randomness is a fixed-seed PRNG run once in create(). WebGL through the THREE passed
// in: one full-frame shader draws the ground, the map's contours and the amber glow of the meter; a 2D canvas on a second
// quad carries the trails, cards and type (one card drawn per frame, then copied, as the cards are identical).
// A lab scene component (see ../harness.js). Apache-2.0. By the studio's scene-smith for c.productions-datacentres.
export const meta = {
  id: 'dc1-loops-2',
  title: 'Explore, don\'t run it forever',
  beat: 'Beat 2 of film 1. Exploring with AI is fine when it is small: a few rough trails, a little power each. The waste is running that exploration all the time, for every user, every day: the same loop copied until the frame fills, one total meter climbing.',
  seconds: 12,
  sources: [
    { title: 'Dinis Cruz\'s brief for this film: site/productions/plans/2026-11-30-data-centres-cell.md', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/dev/site/productions/plans/2026-11-30-data-centres-cell.md' },
    { title: 'Dinis Cruz, "Data centres are the wrong conversation"', url: 'https://newsroom.sgit.ai/articles/data-centres-are-the-wrong-conversation.html' },
  ],
};

// ---- Colours and type (the house look, as the cover) ----
const NAVY0 = '#0b1420', NAVY1 = '#12263a', INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5', SLATE = '#33496a';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const LABEL = 'Drawn by code · voice made by AI · sources on the page';
const QUOTE = '“The problem is when you take that and you run that all the time.”', WHO = 'Dinis Cruz', EXPLORE = 'explore with AI';

// ---- Timing (s) ----
const T = { hero: [0.6, 3.6], lift: [3.8, 4.7], loop0: 4.6, period: 1.25, first: 5.0, step: 0.62, slide: 0.45, quote: 6.7 };
const STAGES = 9;                                   // 2^9 = 512 cards at the end
const TK = Array.from({ length: STAGES + 1 }, (_, k) => k ? T.first + (k - 1) * T.step : -1);

// ---- The card, in card units (w 0.88, h 1, pitch 1 x 1.12); the trail's box and the bottom row inside it ----
const CW = 0.88, PX = 1.0, PY = 1.12;
const IN = { x0: 0.09, x1: 0.91, y0: 0.07, y1: 0.72 };

// ---- Layouts (screen px) ----
// grid: centre of the wall and px per card unit, per stage; dir: which way each doubling grows; meter: the total meter
// (x, width, top, bottom); hero: the box the closed trail is drawn in before it becomes a card; others: the other
// trails' boxes [cx, cy, w, h]; quote: left x, top, width, size; band: the caption band to keep quiet.
const LAY = {
  L: { W: 1280, H: 720, label: [640, 14, 24],
    c0: [612, 378], c1: [640, 360], cFrom: 8, S: [230, 230, 130, 130, 64, 64, 32, 32, 34, 40], dir: 'xyxyxyxyx',
    meter: [894, 30, 244, 520], hero: [440, 122, 840, 470], explore: [352, 104],
    others: [[250, 200, 260, 200], [1040, 190, 250, 210], [240, 430, 230, 170], [1050, 420, 240, 180], [930, 470, 200, 110], [360, 120, 200, 120], [700, 500, 210, 80]],
    quote: [352, 62, 576, 36], band: [530, 660] },
  P: { W: 720, H: 1280, label: [360, 22, 26],
    c0: [334, 630], c1: [360, 640], cFrom: 8, S: [220, 220, 200, 150, 105, 74, 52, 37, 37, 40], dir: 'xyxyxyxyy',
    meter: [592, 30, 404, 860], hero: [100, 380, 620, 800], explore: [100, 360],
    others: [[170, 280, 260, 160], [560, 300, 250, 170], [160, 820, 260, 110], [570, 830, 250, 100], [360, 240, 220, 80], [120, 600, 160, 200], [620, 620, 150, 180]],
    quote: [40, 150, 640, 40], band: [880, 1100] },   // v0.4: the meter left of x 630 (platform buttons), the quote below the top 120 px
};

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k;
const win = (t, a, b) => clamp((t - a) / (b - a)), ease = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };
const easeOut = (v) => 1 - Math.pow(1 - clamp(v), 3);
const prng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
const rgba = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;

// a wandering loop in a unit box: two laps of a lumpy rosette, so it closes where it began; cl is the normalised length
function makeTrail(rnd) {
  const p = [rnd() * 6.28, rnd() * 6.28, rnd() * 6.28, rnd() * 6.28], a = [0.2 + rnd() * 0.08, 0.1 + rnd() * 0.06, 0.05 + rnd() * 0.04];
  const rot = rnd() * 6.28, raw = [];
  for (let j = 0; j <= 220; j++) {
    const th = (j / 220) * 4 * Math.PI;
    const r = 0.62 + a[0] * Math.sin(1.5 * th + p[0]) + a[1] * Math.sin(2.5 * th + p[1]) + a[2] * Math.sin(5.5 * th + p[2]) + 0.03 * Math.sin(9.5 * th + p[3]);
    raw.push([Math.cos(th + rot) * r, Math.sin(th + rot) * r * 0.92]);
  }
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of raw) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const pts = raw.map(([x, y]) => [(x - x0) / (x1 - x0), (y - y0) / (y1 - y0)]), cl = [0];
  for (let j = 1; j < pts.length; j++) cl.push(cl[j - 1] + Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]));
  return { pts, cl: cl.map((v) => v / cl[cl.length - 1]) };
}

// where card i sits at stage k (card units, wall centred on 0): each doubling copies the whole wall beside or under itself
function wallPositions(dir) {
  const pos = [[[0, 0]]]; let cols = 1, rows = 1;
  for (let k = 1; k <= STAGES; k++) {
    const prev = pos[k - 1], n = prev.length, ox = dir[k - 1] === 'x' ? cols * PX : 0, oy = dir[k - 1] === 'y' ? rows * PY : 0, next = [];
    for (let i = 0; i < 2 * n; i++) { const [x, y] = prev[i % n], s = i < n ? -0.5 : 0.5; next.push([x + s * ox, y + s * oy]); }
    if (ox) cols *= 2; else rows *= 2; pos.push(next);
  }
  return pos;
}

export async function create({ canvas, THREE, reduced }) {
  const rnd = prng(20261130);
  const hero = makeTrail(rnd), others = Array.from({ length: 7 }, () => {
    const tr = makeTrail(rnd); tr.t0 = 0.05 + rnd() * 2.3; tr.dur = 1.6 + rnd() * 1.2; tr.stop = 0.35 + rnd() * 0.45; tr.a = 0.3 + rnd() * 0.25; return tr; });
  others.sort((a, b) => a.t0 - b.t0); others[0].t0 = -1.3; others[1].t0 = -0.7; others[2].t0 = -0.2;
  const WALL = { L: wallPositions(LAY.L.dir), P: wallPositions(LAY.P.dir) };
  // each card's own looseness (card units and radians); card 0, the one lifted from the trail, sits square
  const jr = prng(4242), JIT = Array.from({ length: 1 << STAGES }, (_, i) => i ? [(jr() - 0.5) * 0.34, (jr() - 0.5) * 0.3, (jr() - 0.5) * 0.16] : [0, 0, 0]);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor(NAVY0, 1);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene(), quad = new THREE.PlaneGeometry(2, 2);
  const v3 = (hex) => new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));
  const U = { uRes: { value: new THREE.Vector2(1280, 720) }, uT: { value: 0 }, uMeter: { value: new THREE.Vector4() }, uLevel: { value: 0 },
    uHero: { value: new THREE.Vector4() }, uWarm: { value: 0 },
    uNavy0: { value: v3(NAVY0) }, uNavy1: { value: v3(NAVY1) }, uSlate: { value: v3(SLATE) }, uTeal: { value: v3(TEAL) }, uAmber: { value: v3(AMBER) } };
  const mat = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float;
uniform vec2 uRes; uniform float uT, uLevel, uWarm; uniform vec4 uMeter, uHero;
uniform vec3 uNavy0, uNavy1, uSlate, uTeal, uAmber;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }
void main() {
  vec2 fp = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec3 col = mix(uNavy0, uNavy1, smoothstep(0.0, 1.0, fp.y / uRes.y));
  // the dark map: contour lines, drifting very slowly
  vec2 w = fp + vec2(uT * 4.0, -uT * 2.0);
  float h = fbm(w * 0.0042 + 3.0) * 9.0, d = abs(fract(h + 0.5) - 0.5) / max(fwidth(h), 1e-4);
  float ln = 1.0 - clamp(d - 0.4, 0.0, 1.0), major = step(0.5, fract(floor(h + 0.5) * 0.5));
  col += uSlate * ln * (0.2 + 0.14 * major);
  // a faint teal warmth under the trail being followed
  col += uTeal * uHero.w * 0.10 * exp(-length(fp - uHero.xy) / uHero.z);
  // the total meter's amber: a glow round its filled part, and the whole frame warming as it climbs
  float top = mix(uMeter.w, uMeter.z, uLevel);
  vec2 q = fp - vec2(uMeter.x, clamp(fp.y, top, uMeter.w));
  float dm = max(length(q) - uMeter.y * 0.5, 0.0);
  col += uAmber * step(0.001, uLevel) * (0.30 * exp(-dm / 18.0) + 0.10 * exp(-dm / 120.0)) * (0.5 + 0.5 * uLevel);
  col += uAmber * uWarm * 0.05 * (1.0 - 0.6 * smoothstep(0.0, 1.0, abs(fp.x / uRes.x - 0.5) * 2.0));
  float vig = length((fp / uRes - 0.5) * vec2(1.0, 0.85)); col *= 1.0 - 0.3 * smoothstep(0.3, 0.85, vig);
  col += (hash(fp) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}` });
  const bg = new THREE.Mesh(quad, mat); bg.frustumCulled = false; bg.renderOrder = 0; scene.add(bg);

  const hud = document.createElement('canvas'), g = hud.getContext('2d'), tex = new THREE.CanvasTexture(hud);
  tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false; tex.premultiplyAlpha = true;
  const hudMat = new THREE.ShaderMaterial({ uniforms: { map: { value: tex } }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 vUv; void main() { vec4 c = texture2D(map, vUv); gl_FragColor = c; }' });
  hudMat.blending = THREE.CustomBlending; hudMat.blendSrc = THREE.OneFactor; hudMat.blendDst = THREE.OneMinusSrcAlphaFactor;
  const hudMesh = new THREE.Mesh(quad, hudMat); hudMesh.frustumCulled = false; hudMesh.renderOrder = 1; scene.add(hudMesh);
  const sprite = document.createElement('canvas'), sg = sprite.getContext('2d');
  try { await Promise.all([document.fonts.load('700 36px Inter'), document.fonts.load('600 28px Inter'), document.fonts.load('400 24px Inter')]); } catch (e) { /* the fallback sans */ }

  // ---- drawing ----
  // a trail in rect [x0, y0, x1, y1] from fraction a to b, in n chunks whose alpha runs from aTail to aHead
  function trail(c, tr, R, a, b, lw, aTail, aHead, n = 8) {
    if (b <= a) return;
    const P = (j) => [R[0] + tr.pts[j][0] * (R[2] - R[0]), R[1] + tr.pts[j][1] * (R[3] - R[1])];
    const at = (f) => { let j = 1; while (j < tr.cl.length - 1 && tr.cl[j] < f) j++; const k = (f - tr.cl[j - 1]) / Math.max(1e-6, tr.cl[j] - tr.cl[j - 1]);
      const A = P(j - 1), B = P(j); return [lerp(A[0], B[0], clamp(k)), lerp(A[1], B[1], clamp(k)), j]; };
    c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round';
    for (let s = 0; s < n; s++) {
      const fa = lerp(a, b, s / n), fb = lerp(a, b, (s + 1) / n), A = at(fa), B = at(fb);
      c.strokeStyle = rgba(TEAL, lerp(aTail, aHead, (s + 1) / n)); c.beginPath(); c.moveTo(A[0], A[1]);
      for (let j = A[2]; j < B[2]; j++) { const p = P(j); c.lineTo(p[0], p[1]); }
      c.lineTo(B[0], B[1]); c.stroke();
    }
    return at(b);
  }
  const dot = (c, x, y, r, hex, a, blur) => { c.save(); c.shadowColor = rgba(hex, a); c.shadowBlur = blur; c.fillStyle = rgba(hex, a);
    c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); c.restore(); };
  const rrect = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  // the loop arrow: a near-full circle with an arrowhead
  function loopArrow(c, cx, cy, r, a, spin) {
    c.save(); c.strokeStyle = rgba(INK, a); c.fillStyle = rgba(INK, a); c.lineWidth = Math.max(1, r * 0.32); c.lineCap = 'round';
    const a0 = spin - 0.3, a1 = spin + 4.9; c.beginPath(); c.arc(cx, cy, r, a0, a1); c.stroke();
    const ex = cx + r * Math.cos(a1), ey = cy + r * Math.sin(a1), tx = -Math.sin(a1), ty = Math.cos(a1), nx = Math.cos(a1), ny = Math.sin(a1), s = r * 0.75;
    c.beginPath(); c.moveTo(ex + tx * s, ey + ty * s); c.lineTo(ex + nx * s * 0.75, ey + ny * s * 0.75); c.lineTo(ex - nx * s * 0.75, ey - ny * s * 0.75); c.closePath(); c.fill(); c.restore();
  }
  // one card at (x, y) of width w (height w / CW). o: outline drawn (0..1), fill, icons (0..1), mode 'loop' or a draw fraction
  function card(c, x, y, w, o) {
    const h = w / CW, r = w * 0.08, lw = clamp(w * 0.016, 1, 3.4);
    if (o.fill > 0) { c.fillStyle = rgba(NAVY1, 0.92 * o.fill); rrect(c, x, y, w, h, r); c.fill(); }
    if (o.outline > 0) {
      c.save(); c.strokeStyle = rgba(INK, (o.oa ?? 0.42) + 0.4 * (o.flash || 0)); c.lineWidth = clamp(w * 0.012, 1, 2.2);
      if (o.outline < 1) { const per = 2 * (w + h); c.setLineDash([per * o.outline, per]); }
      rrect(c, x, y, w, h, r); c.stroke(); c.restore();
    }
    const R = [x + IN.x0 * w, y + IN.y0 * h, x + IN.x1 * w, y + IN.y1 * h];
    c.save(); c.shadowColor = rgba(TEAL, 0.8); c.shadowBlur = lw * 3;
    if (o.draw !== undefined) {                                   // drawing once (the exploring phase)
      const e = trail(c, hero, R, 0, o.draw, lw, 0.35, 0.95, 14);
      if (e && o.draw < 1) dot(c, e[0], e[1], lw * 1.3, INK, 0.95, lw * 5);
    } else {                                                      // the loop: the whole trail faint, a bright run going round
      const hd = o.head, base = o.base;
      trail(c, hero, R, 0, 1, lw * 0.85, base, base, 1);
      const a = hd - 0.3, s1 = Math.max(0, a);
      const e = trail(c, hero, R, s1, hd, lw * 1.15, lerp(0.15, 0.95, (s1 - a) / 0.3), 0.98, 6);
      if (a < 0) trail(c, hero, R, 1 + a, 1, lw * 1.15, 0.15, lerp(0.15, 0.95, -a / 0.3), 3);
      if (e) dot(c, e[0], e[1], lw * 1.25, INK, 0.95, lw * 4);
    }
    c.restore();
    if (o.icons > 0) {                                            // the loop arrow and the small amber meter
      const cy = y + 0.855 * h, ir = w * 0.07;
      loopArrow(c, x + 0.2 * w, cy, ir, 0.85 * o.icons, (o.head || 0) * 6.2832);
      const mx = x + 0.36 * w, mw = 0.54 * w, mh = Math.max(2, 0.075 * h);
      c.strokeStyle = rgba(AMBER, 0.55 * o.icons); c.lineWidth = Math.max(1, w * 0.008); rrect(c, mx, cy - mh / 2, mw, mh, mh / 2); c.stroke();
      const lv = o.meter ?? 0; if (lv > 0) { c.save(); c.shadowColor = rgba(AMBER, 0.9); c.shadowBlur = mh * 1.5; c.fillStyle = rgba(AMBER, 0.95 * o.icons);
        rrect(c, mx, cy - mh / 2, Math.max(mh, mw * lv), mh, mh / 2); c.fill(); c.restore(); }
    }
  }

  // ---- the wall: positions, scale and centre at time t ----
  function wall(t, L, W) {
    let K = 0; for (let k = 1; k <= STAGES; k++) if (t >= TK[k]) K = k;
    const p = K ? easeOut((t - TK[K]) / T.slide) : 1, S = lerp(L.S[Math.max(0, K - 1)], L.S[K], K ? p : 1);
    const cf = (k) => (k >= L.cFrom ? L.c1 : L.c0), c0 = cf(Math.max(0, K - 1)), c1 = cf(K);
    const cx = lerp(c0[0], c1[0], p), cy = lerp(c0[1], c1[1], p), n = 1 << K, half = n >> 1, cards = [];
    for (let i = 0; i < n; i++) {
      const to = W[K][i], fi = K ? i % Math.max(1, half) : i, from = K ? W[K - 1][fi] : to, isNew = K > 0 && i >= half;
      const ja = JIT[fi], jb = JIT[i], j = [0, 1, 2].map((q) => lerp(ja[q], jb[q], p));
      cards.push({ x: cx + (lerp(from[0], to[0], p) + j[0]) * S, y: cy + (lerp(from[1], to[1], p) + j[1]) * S, r: j[2], isNew, p });
    }
    return { K, p, S, cards };
  }
  // the total meter's level: a square root of the count, so it climbs at every doubling and is full at the end
  const level = (t) => { let lv = 0; for (let k = 0; k <= STAGES; k++) { const on = k ? easeOut((t - TK[k]) / T.slide) : clamp((t - 4.7) / 0.4); lv = Math.max(lv, on * Math.sqrt((1 << k) / 512) ); } return lv; };

  let quoteLines = null, qsz = 0, size = '';
  function layoutQuote(L) {
    const [, , maxW, fs0] = L.quote, words = QUOTE.split(' ');
    const wrap = (mw) => { const lines = []; let cur = '';
      for (const wd of words) { const tr = cur ? cur + ' ' + wd : wd; if (g.measureText(tr).width > mw && cur) { lines.push(cur); cur = wd; } else cur = tr; }
      lines.push(cur); return lines; };
    for (let fs = fs0; fs >= 32; fs -= 2) { g.font = `700 ${fs}px ${FONT}`; let lines = wrap(maxW); if (lines.length > 3) continue;
      // balance: narrow the measure while the line count holds, so no word is left alone
      for (let mw = maxW; mw > maxW * 0.5; mw -= 8) { const l2 = wrap(mw); if (l2.length > lines.length) break; lines = l2; }
      quoteLines = lines; qsz = fs; return; }
    g.font = `700 32px ${FONT}`; quoteLines = wrap(maxW); qsz = 32;
  }

  function render(time, w, h) {
    const t = reduced ? meta.seconds : clamp(time, 0, meta.seconds), L = h > w ? LAY.P : LAY.L, W = h > w ? WALL.P : WALL.L;
    if (`${w}x${h}` !== size) { size = `${w}x${h}`; renderer.setSize(w, h, false); hud.width = w; hud.height = h; tex.dispose(); /* a new size needs new texture storage: three keeps the first size otherwise, and the switch of orientation would stretch the old picture */ layoutQuote(L); }
    g.clearRect(0, 0, w, h);
    const [mx, mw, mTop, mBot] = L.meter, lv = level(t), head = ((t - T.loop0) / T.period % 1 + 1) % 1;

    // ---- 0 to 5 s: the exploring. The other trails wander from their specks and stop; they fade as the card forms ----
    const fadeOthers = 1 - ease(win(t, 3.7, 4.5));
    if (fadeOthers > 0) {
      others.forEach((tr, i) => {
        const B = L.others[i]; if (!B) return; const R = [B[0] - B[2] / 2, B[1] - B[3] / 2, B[0] + B[2] / 2, B[1] + B[3] / 2];
        const sp = win(t, tr.t0 - 0.25, tr.t0), f = tr.stop * easeOut(win(t, tr.t0, tr.t0 + tr.dur));
        if (sp <= 0) return;
        const sx = R[0] + tr.pts[0][0] * (R[2] - R[0]), sy = R[1] + tr.pts[0][1] * (R[3] - R[1]);
        const pulse = Math.exp(-Math.max(0, t - tr.t0) / 0.4);
        dot(g, sx, sy, 2.6 + 2 * pulse, AMBER, (0.5 + 0.5 * pulse) * sp * fadeOthers, 10 + 10 * pulse);
        g.save(); g.shadowColor = rgba(TEAL, 0.6); g.shadowBlur = 6;
        const e = trail(g, tr, R, 0, f, 2, 0.08 * fadeOthers, tr.a * fadeOthers, 8); g.restore();
        if (e && f < tr.stop - 0.002) dot(g, e[0], e[1], 2.4, TEAL, 0.9 * fadeOthers, 8);
      });
    }
    // the small label, while exploring
    const ea = ease(win(t, 0.4, 0.9)) * (1 - ease(win(t, 3.5, 4.1)));
    if (ea > 0) { g.font = `600 28px ${FONT}`; g.fillStyle = rgba(TEAL, ea); g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText(EXPLORE, L.explore[0], L.explore[1]); }

    // ---- the trail that closes its loop, lifted into a card ----
    const WL = wall(t, L, W), m = ease(win(t, T.lift[0], T.lift[1]));
    if (t < T.first) {
      const c1 = WL.cards[0], cw1 = CW * L.S[0], R1 = [c1.x - cw1 / 2 + IN.x0 * cw1, c1.y - 0.5 * L.S[0] + IN.y0 * L.S[0], c1.x - cw1 / 2 + IN.x1 * cw1, c1.y - 0.5 * L.S[0] + IN.y1 * L.S[0]];
      const R = L.hero.map((v, i) => lerp(v, R1[i], m)), iw = (R[2] - R[0]) / (IN.x1 - IN.x0), cx0 = R[0] - IN.x0 * iw, cy0 = R[1] - IN.y0 * (iw / CW);
      const sp = win(t, T.hero[0] - 0.3, T.hero[0]), pulse = Math.exp(-Math.max(0, t - T.hero[0]) / 0.4);
      const sx = R[0] + hero.pts[0][0] * (R[2] - R[0]), sy = R[1] + hero.pts[0][1] * (R[3] - R[1]);
      dot(g, sx, sy, 3 + 2.5 * pulse, AMBER, (0.6 + 0.4 * pulse) * sp * (1 - m), 12 + 12 * pulse);
      const draw = easeOut(win(t, T.hero[0], T.hero[1]) * 0.98 + 0.02 * win(t, T.hero[0], T.hero[1]));
      const looping = t >= T.loop0;
      card(g, cx0, cy0, iw, { outline: ease(win(t, 3.9, 4.6)), fill: m, icons: ease(win(t, 4.3, 4.75)), flash: 0,
        ...(looping ? { head, base: lerp(0.8, 0.32, win(t, T.loop0, T.loop0 + 0.3)), meter: head } : { draw }) });
      const cx = (R[0] + R[2]) / 2, cy = (R[1] + R[3]) / 2; U.uHero.value.set(cx, cy, (R[2] - R[0]) * 0.55, ease(win(t, 0.8, 2)) * (1 - m * 0.6));
    } else U.uHero.value.set(0, 0, 1, 0);

    // ---- from 5 s: the same card, copied. One card is drawn per frame; the wall is copies of it ----
    if (t >= T.first) {
      const cw = CW * WL.S, chh = WL.S, pad = 6, sw = Math.ceil(cw + 2 * pad), sh = Math.ceil(chh + 2 * pad);
      if (sprite.width !== sw || sprite.height !== sh) { sprite.width = sw; sprite.height = sh; } else sg.clearRect(0, 0, sw, sh);
      card(sg, pad, pad, cw, { outline: 1, oa: lerp(0.24, 0.42, clamp((cw - 30) / 90)), fill: 1, icons: 1, head, base: lerp(0.6, 0.32, clamp((cw - 30) / 120)), meter: head });
      const order = WL.cards.filter((c) => c.isNew).concat(WL.cards.filter((c) => !c.isNew));   // copies slide out from under
      for (const c of order) {
        const x = -cw / 2 - pad, y = -chh / 2 - pad;
        if (c.x - sw > w || c.y - sh > h || c.x + sw < 0 || c.y + sh < 0) continue;
        g.save(); g.translate(c.x, c.y); g.rotate(c.r);
        g.globalAlpha = c.isNew ? 0.35 + 0.65 * c.p : 1; g.drawImage(sprite, x, y); g.globalAlpha = 1;
        if (c.isNew && c.p < 1) { g.strokeStyle = rgba(INK, 0.7 * (1 - c.p)); g.lineWidth = Math.max(1, cw * 0.02); rrect(g, x + pad, y + pad, cw, chh, cw * 0.08); g.stroke(); }
        g.restore();
      }
      // keep the caption band and the label quiet: the wall runs behind them, faded out of the layer
      const [b0, b1] = L.band, gr = g.createLinearGradient(0, b0 - 30, 0, b1 + 30), f = 30 / (b1 - b0 + 60);
      gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(f, 'rgba(0,0,0,0.7)'); gr.addColorStop(1 - f, 'rgba(0,0,0,0.7)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      const gt = g.createLinearGradient(0, 0, 0, L.label[1] + 50); gt.addColorStop(0, 'rgba(0,0,0,0.85)'); gt.addColorStop(0.6, 'rgba(0,0,0,0.75)'); gt.addColorStop(1, 'rgba(0,0,0,0)');
      g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = gr; g.fillRect(0, b0 - 30, w, b1 - b0 + 60);
      g.fillStyle = gt; g.fillRect(0, 0, w, L.label[1] + 50); g.restore();
    }

    // ---- the one big total meter (no number), on a navy plate so the wall can run behind it ----
    const ma = ease(win(t, 4.5, 5.0));
    if (ma > 0) {
      g.save(); g.globalAlpha = ma;
      g.shadowColor = rgba(NAVY0, 0.9); g.shadowBlur = 18; g.fillStyle = rgba(NAVY0, 0.92); rrect(g, mx - 12, mTop - 44, mw + 24, mBot - mTop + 56, 12); g.fill(); g.shadowBlur = 0;
      dot(g, mx + mw / 2, mTop - 22, 4 + 2 * lv, AMBER, 0.5 + 0.5 * lv, 10 + 16 * lv);
      g.strokeStyle = rgba(INK, 0.5); g.lineWidth = 2; rrect(g, mx, mTop, mw, mBot - mTop, mw / 2); g.stroke();
      const fh = (mBot - mTop - 6) * lv; if (fh > 1) {
        const gy = g.createLinearGradient(0, mBot, 0, mBot - fh); gy.addColorStop(0, rgba(AMBER, 0.85)); gy.addColorStop(1, rgba(AMBER, 1));
        g.shadowColor = rgba(AMBER, 0.9); g.shadowBlur = 14 + 20 * lv; g.fillStyle = gy; rrect(g, mx + 3, mBot - 3 - fh, mw - 6, fh, Math.min((mw - 6) / 2, fh / 2)); g.fill(); g.shadowBlur = 0;
        // each loop shows as a small tick of light running up the column
        const ry = mBot - 3 - fh * head; g.fillStyle = rgba(INK, 0.35 * lv); g.fillRect(mx + 5, ry - 1, mw - 10, 2);
      }
      g.restore();
    }
    U.uMeter.value.set(mx + mw / 2, mw, mTop, mBot); U.uLevel.value = lv * ma; U.uWarm.value = ease(win(lv, 0.4, 1));

    // ---- his words, as a quote with his name; a plate behind once the wall reaches them ----
    const qa = ease(win(t, T.quote, T.quote + 0.6));
    if (qa > 0 && quoteLines) {
      const [qx, qy, qw] = L.quote, lead = qsz * 1.2, nameY = qy + quoteLines.length * lead + 40;
      const plate = ease(win(t, TK[7] - 0.2, TK[8] + 0.2));
      if (plate > 0) { g.save(); g.globalAlpha = plate * qa; g.shadowColor = rgba(NAVY0, 0.95); g.shadowBlur = 24; g.fillStyle = rgba(NAVY0, 0.9);
        g.font = `700 ${qsz}px ${FONT}`; const tw = Math.max(...quoteLines.map((s) => g.measureText(s).width));
        rrect(g, qx - 22, qy - 16, Math.min(tw + 44, qw + 44, w - qx + 10), nameY - qy + 26, 14); g.fill(); g.restore(); }
      g.textAlign = 'left'; g.textBaseline = 'top';
      quoteLines.forEach((s, i) => { const a = ease(win(t, T.quote + i * 0.18, T.quote + 0.5 + i * 0.18)), rise = (1 - a) * 10;
        g.font = `700 ${qsz}px ${FONT}`; g.fillStyle = rgba(INK, a); g.fillText(s, qx, qy + i * lead + rise); });
      const na = ease(win(t, T.quote + 0.7, T.quote + 1.2));
      g.font = `600 32px ${FONT}`; g.fillStyle = rgba(INK, 0.72 * na); g.fillText(WHO, qx, nameY - 34);
    }

    // ---- the label line, as the cover ----
    { const [lx, ly, ls] = L.label; g.font = `400 ${ls}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'top';
      g.save(); g.shadowColor = rgba(NAVY0, 0.9); g.shadowBlur = 10; g.fillStyle = rgba(INK, 0.7); g.fillText(LABEL, lx, ly); g.restore(); }

    U.uRes.value.set(w, h); U.uT.value = t; tex.needsUpdate = true;
    renderer.render(scene, camera);
  }
  return { render, dispose() { quad.dispose(); mat.dispose(); hudMat.dispose(); tex.dispose(); renderer.dispose(); } };
}
