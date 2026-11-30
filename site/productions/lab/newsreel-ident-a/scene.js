// PrompTugal.news ident A, "The map": 3 seconds. v0.1.
// [0,0.15] the cover: a ghost of mainland Portugal on a faint graticule, two sparks waiting at the northern border.
// [0,1.45] two pens of light draw the real outline from the Minho southwards, one down the coast and one down the
// border with Spain, and meet on the Algarve; each town lights as an amber point the moment a pen passes it.
// [1.5,2.0] the outline turns edge-on like a card and folds into a line of light the width of the wordmark; the towns
// ride the line into the full stop of ".news".
// HIT at 2.00 s: the towns land on the full stop, the wordmark snaps on with a flash and a ring.
// [2.0,3.0] the line settles under the wordmark, "The latest from Portugal" rises in.
// The outline is Natural Earth 1:50m (via ../newsreel-weather-pt/data.js); the towns are the IPMA forecast places in
// the same file (positions only). Projected equirectangularly with a cos(39.6°) correction. Uses Inter and the
// channel's colours from ../newsreel-desk/scene.js. A lab scene component (see ../harness.js). render(t) is a pure
// function of t. Apache-2.0.

import { LAYER, loadInter } from '../newsreel-desk/scene.js';
import { DATA } from '../newsreel-weather-pt/data.js';

export const HIT = 2.0;   // seconds: the instant the wordmark resolves (for the music)
export const meta = {
  id: 'newsreel-ident-a',
  title: 'PrompTugal.news ident A: the map',
  beat: 'The real outline of mainland Portugal draws itself as a line of light from north to south, its towns light up in amber, and the map folds into the PrompTugal.news wordmark.',
  seconds: 3,
  hit: HIT,
  sources: [
    { title: 'Mainland Portugal outline: Natural Earth 1:50m (public domain) via world-atlas 2.0.2', url: 'https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json' },
    { title: 'Town positions: IPMA city forecast places via data.promptugal.news', url: DATA.ipma_city_forecasts.source },
  ],
};

const { NAVY, INK, AMBER, TEAL, SOFT, FONT } = LAYER;
const LABEL = 'synthetic, made by code';
const LINE = 'The latest from Portugal';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const prog = (t, a, b) => clamp((t - a) / (b - a));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const outCubic = (x) => 1 - Math.pow(1 - clamp(x), 3);
const inCubic = (x) => Math.pow(clamp(x), 3);
const outBack = (x) => { x = clamp(x); const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;

// timings
const T_DRAW = [0.0, 1.45], T_FOLD = [1.5, 2.0], T_LINE = [2.2, 2.6];

// ---- geometry, once: the ring resampled by arc length, starting at its northernmost point ----
const KX = Math.cos(39.6 * Math.PI / 180);
const RING = DATA.outline.ring.map(([lon, lat]) => [lon * KX, lat]);
const N = 720;
function resample() {
  let n0 = 0; RING.forEach((p, i) => { if (p[1] > RING[n0][1]) n0 = i; });
  const pts = []; for (let i = 0; i <= RING.length; i++) pts.push(RING[(n0 + i) % RING.length]);
  const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const L = cum[cum.length - 1], out = []; let j = 0;
  for (let k = 0; k < N; k++) { const s = L * k / N; while (cum[j + 1] < s) j++; const f = (s - cum[j]) / (cum[j + 1] - cum[j]); out.push([lerp(pts[j][0], pts[j + 1][0], f), lerp(pts[j][1], pts[j + 1][1], f)]); }
  return out;
}
const R = resample();
const BB = R.reduce((b, [x, y]) => [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)], [1e9, 1e9, -1e9, -1e9]);
// the two pens: forward from index 0 (east, the border) and backward (west, the coast); each covers half the ring
const penIdx = (p) => Math.round(p * N / 2);
const TOWNS = DATA.ipma_city_forecasts.today.filter((c) => c.lon > -10 && c.lat > 36.5).map((c) => {
  const x = c.lon * KX, y = c.lat; let lit = 1;
  for (let s = 0; s <= 400; s++) { const p = s / 400, a = R[penIdx(p) % N], b = R[(N - penIdx(p)) % N]; if (Math.min(a[1], b[1]) <= y) { lit = p; break; } }
  return { name: c.name, x, y, lit };
});

export async function create({ canvas, THREE, reduced }) {
  await loadInter();
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  // the plate: navy, a cool pool of light where the map sits, a slow amber dawn from the south, a fine grain
  const uni = { uT: { value: 0 }, uRes: { value: new THREE.Vector2(1280, 720) }, uC: { value: new THREE.Vector2(0.5, 0.5) }, uFlash: { value: 0 } };
  const bg = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.ShaderMaterial({ uniforms: uni, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `uniform float uT; uniform vec2 uRes; uniform vec2 uC; uniform float uFlash; varying vec2 vU;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec2 px = vU * uRes; float m = min(uRes.x, uRes.y);
        vec3 navy = vec3(0.043, 0.078, 0.125), deep = vec3(0.016, 0.031, 0.055);
        float r = length((px - uC * uRes) / m);
        vec3 c = mix(navy * 1.25, deep, smoothstep(0.0, 1.1, r));
        c += vec3(0.07, 0.16, 0.18) * exp(-r * r * 4.0) * 0.55;                                       // teal pool
        c += vec3(1.0, 0.78, 0.34) * exp(-pow((vU.y - 0.0) * 2.2, 2.0)) * 0.05 * smoothstep(0.2, 1.5, uT);   // amber dawn
        c += vec3(1.0, 0.85, 0.55) * uFlash * exp(-r * r * 3.0) * 0.22;                               // the hit
        c += (h(floor(px) + floor(uT * 24.0)) - 0.5) * 0.022;                                         // grain
        gl_FragColor = vec4(c, 1.0);
      }` })));
  bg.frustumCulled = false; scene.add(bg);
  const hudCv = document.createElement('canvas'), g = hudCv.getContext('2d');
  const hudTex = keep(new THREE.CanvasTexture(hudCv)); hudTex.colorSpace = THREE.SRGBColorSpace; hudTex.minFilter = THREE.LinearFilter; hudTex.generateMipmaps = false;
  const hud = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.MeshBasicMaterial({ map: hudTex, transparent: true, depthTest: false, depthWrite: false })));
  hud.frustumCulled = false; hud.renderOrder = 1; scene.add(hud);

  const font = (s, w) => `${w} ${s}px ${FONT}`;
  const tw = (s, size, w, sp = 0) => { g.font = font(size, w); g.letterSpacing = sp + 'px'; const v = g.measureText(s).width; g.letterSpacing = '0px'; return v; };
  const txt = (s, x, y, size, w, col, align = 'left', sp = 0) => { g.font = font(size, w); g.fillStyle = col; g.textAlign = align; g.letterSpacing = sp + 'px'; g.fillText(s, x, y); g.letterSpacing = '0px'; };

  function render(t0, W, H) {
    const t = reduced ? 2.95 : clamp(t0, 0, 3);
    renderer.setSize(W, H, false);
    if (hudCv.width !== W || hudCv.height !== H) { hudCv.width = W; hudCv.height = H; }
    const port = H > W, u = Math.min(W, H) / 720;
    // the map's box
    const mapH = port ? H * 0.62 : H * 0.78, s = mapH / (BB[3] - BB[1]), mcx = W / 2, mcy = port ? H * 0.45 : H * 0.5;
    const P = ([x, y]) => [mcx + (x - (BB[0] + BB[2]) / 2) * s, mcy - (y - (BB[1] + BB[3]) / 2) * s];
    // the wordmark's box
    const mS = Math.min(port ? 84 : 104, (W * (port ? 0.86 : 0.7)) / (tw('PrompTugal.news', 100, 800, -2) / 100)), sp = -mS * 0.02;
    const w1 = tw('PrompTugal', mS, 800, sp), mW = w1 + tw('.news', mS, 800, sp), mx = W / 2 - mW / 2, my = port ? H * 0.5 : H * 0.5 + mS * 0.3;
    const dotX = mx + w1 + tw('.', mS, 800, sp) * 0.5, dotY = my - mS * 0.085, lineY = my + mS * 0.32;
    uni.uRes.value.set(W, H); uni.uT.value = t; uni.uC.value.set(0.5, port ? 0.55 : 0.5);

    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.textBaseline = 'alphabetic'; g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    const pd = 0.04 + 0.96 * outCubic(prog(t, T_DRAW[0], T_DRAW[1]));   // a little already drawn at 0: the cover
    const pen = Math.min(1, pd), fold = ease(prog(t, T_FOLD[0], T_FOLD[1]));

    // a faint graticule and lat/lon ticks, fading as the map leaves
    g.globalAlpha = 0.5 * (1 - fold);
    g.strokeStyle = 'rgba(95,208,197,0.12)'; g.lineWidth = 1;
    for (let lat = 37; lat <= 42; lat++) { const [, y] = P([0, lat]); g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); txt(`${lat}°N`, port ? 18 * u : W - 70 * u, y - 6, 13 * u, 600, 'rgba(95,208,197,0.45)'); }
    for (let lon = -10; lon <= -6; lon++) { const [x] = P([lon * KX, 0]); g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    g.globalAlpha = 1;

    // the fold: the map turns edge-on about its horizontal axis (a card seen side-on), dropping onto the wordmark's
    // line, then stretches to the wordmark's width. fA: the turn, fB: the stretch.
    const fA = ease(prog(t, T_FOLD[0], T_FOLD[0] + 0.3)), fB = ease(prog(t, T_FOLD[0] + 0.22, T_FOLD[1]));
    const mapW = (BB[2] - BB[0]) * s, sx = lerp(1, mW / mapW, fB), cyF = lerp(mcy, lineY, fA);
    const F = ([x, y]) => [W / 2 + (x - mcx) * sx, cyF + (y - mcy) * Math.cos(fA * Math.PI / 2) * (1 - 0.02) ];
    const pts = R.map((p) => F(P(p)));
    // the ghost: a thin teal outline (the cover), and again faintly behind the wordmark at the end
    const ghostA = 0.55 * (1 - fA) + 0.10 * sstep(prog(t, HIT, HIT + 0.8));
    if (ghostA > 0.01) {
      const gp = fA < 1 ? pts : R.map(P), gs = fA < 1 ? 1 : lerp(1.15, 1.1, prog(t, HIT, 3));
      g.save(); if (fA >= 1) { g.translate(W / 2, mcy); g.scale(gs, gs); g.translate(-W / 2, -mcy); }
      g.globalAlpha = ghostA; g.strokeStyle = TEAL; g.lineWidth = 1.2 * u; g.beginPath(); gp.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.stroke();
      g.restore(); g.globalAlpha = 1;
    }
    // the lit outline: two pens, a glow in three passes
    const n = penIdx(pen), seg = (from, to, dir) => { g.beginPath(); for (let k = 0; k <= to - from; k++) { const [x, y] = pts[(N + dir * (from + k)) % N]; k ? g.lineTo(x, y) : g.moveTo(x, y); } };
    g.globalCompositeOperation = 'lighter'; g.lineJoin = 'round'; g.lineCap = 'round';
    const heat = 1 - 0.35 * sstep(prog(t, 1.5, 1.8)) + 0.6 * Math.exp(-Math.pow((t - HIT) / 0.08, 2));
    for (const [lw, col, a] of [[14, AMBER, 0.08], [6, AMBER, 0.28], [2.2, '#fff4d6', 0.95]]) {
      g.strokeStyle = col; g.lineWidth = lw * u; g.globalAlpha = a * heat;
      seg(0, n, 1); g.stroke(); seg(0, n, -1); g.stroke();
    }
    // the pen heads
    if (pen < 0.995) for (const dir of [1, -1]) {
      const [x, y] = pts[(N + dir * n) % N], rg = g.createRadialGradient(x, y, 0, x, y, 26 * u);
      rg.addColorStop(0, 'rgba(255,246,220,1)'); rg.addColorStop(0.25, 'rgba(255,200,87,0.6)'); rg.addColorStop(1, 'rgba(255,200,87,0)');
      g.globalAlpha = 1; g.fillStyle = rg; g.fillRect(x - 26 * u, y - 26 * u, 52 * u, 52 * u);
    }
    // the meeting flash on the Algarve
    const meet = Math.exp(-Math.pow((t - 1.48) / 0.1, 2));
    if (meet > 0.02 && fold < 0.3) { const [x, y] = pts[N / 2]; const rg = g.createRadialGradient(x, y, 0, x, y, 70 * u); rg.addColorStop(0, `rgba(255,236,190,${0.9 * meet})`); rg.addColorStop(1, 'rgba(255,200,87,0)'); g.fillStyle = rg; g.fillRect(x - 70 * u, y - 70 * u, 140 * u, 140 * u); }

    // the towns: lit as a pen passes; they fold with the map, then race along the line into the full stop
    TOWNS.forEach((c, i) => {
      const age = (pd - c.lit) / 0.06; if (age < 0) return;
      const [x0, y0] = F(P([c.x, c.y])), f = inCubic(prog(t, T_FOLD[0] + 0.3 + (i % 7) * 0.012, HIT));
      if (f >= 1) return;
      const x = lerp(x0, dotX, f), y = lerp(y0, dotY, f);
      const pop = outBack(clamp(age)), r = (3.2 + 2.2 * Math.exp(-age * 0.6)) * u * pop * (1 - 0.4 * f);
      const rg = g.createRadialGradient(x, y, 0, x, y, r * 5); rg.addColorStop(0, 'rgba(255,200,87,0.55)'); rg.addColorStop(1, 'rgba(255,200,87,0)');
      g.globalAlpha = 1; g.fillStyle = rg; g.fillRect(x - r * 5, y - r * 5, r * 10, r * 10);
      g.fillStyle = f > 0 ? '#fff1cc' : AMBER; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      if (age < 1.6 && f <= 0 && fA <= 0) { g.strokeStyle = AMBER; g.lineWidth = 1.5 * u; g.globalAlpha = 0.8 * (1 - age / 1.6); g.beginPath(); g.arc(x, y, r + age * 14 * u, 0, Math.PI * 2); g.stroke(); }
      if (f > 0) { const tl = Math.min(f, 0.25) * (x0 - dotX); const lg = g.createLinearGradient(x, y, x + tl, y); lg.addColorStop(0, 'rgba(255,220,140,0.8)'); lg.addColorStop(1, 'rgba(255,200,87,0)'); g.globalAlpha = 1; g.strokeStyle = lg; g.lineWidth = 2.5 * u; g.beginPath(); g.moveTo(x, y); g.lineTo(x + tl, y); g.stroke(); }
    });
    // Lisbon's name, while the map is whole
    const lis = TOWNS.find((c) => c.name === 'Lisboa'), la = sstep(prog(pd, lis.lit + 0.03, lis.lit + 0.12)) * (1 - sstep(prog(t, 1.45, 1.6)));
    if (la > 0) { const [x, y] = P([lis.x, lis.y]); g.globalCompositeOperation = 'source-over'; g.globalAlpha = la; txt('LISBOA', x - 24 * u, y + 5 * u, 15 * u, 700, INK, 'right', 2); }
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;

    // HIT: the wordmark snaps on, a flash and a ring from the full stop
    const hk = prog(t, HIT - 0.02, HIT + 0.1), flash = t >= HIT - 0.02 ? Math.exp(-(t - HIT) / 0.12) : 0;
    uni.uFlash.value = flash;
    if (hk > 0) {
      const sc = lerp(1.06, 1, outCubic(prog(t, HIT - 0.02, HIT + 0.35))) * (1 + 0.025 * prog(t, HIT + 0.3, 3));   // then a slow push
      g.save(); g.translate(W / 2, my - mS * 0.35); g.scale(sc, sc); g.translate(-W / 2, -(my - mS * 0.35)); g.globalAlpha = clamp(hk * 1.2);
      txt('PrompTugal', mx, my, mS, 800, INK, 'left', sp); txt('.news', mx + w1, my, mS, 800, AMBER, 'left', sp);
      g.restore();
      // the glint: a narrow light passing over the letters after the hit
      const gx = lerp(mx - 80 * u, mx + mW + 80 * u, ease(prog(t, HIT + 0.05, HIT + 0.65)));
      if (gx < mx + mW + 60 * u && t > HIT) { g.save(); g.globalCompositeOperation = 'source-atop'; const lg = g.createLinearGradient(gx - 60 * u, 0, gx + 60 * u, 0); lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(0.5, 'rgba(255,255,255,0.55)'); lg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = lg; g.fillRect(gx - 60 * u, my - mS, 120 * u, mS * 1.3); g.restore(); }
      const rr = outCubic(prog(t, HIT, HIT + 0.6)); g.globalCompositeOperation = 'lighter';
      g.strokeStyle = AMBER; g.lineWidth = 3 * u * (1 - rr); g.globalAlpha = 1 - rr; g.beginPath(); g.arc(dotX, dotY, 6 * u + rr * 160 * u, 0, Math.PI * 2); g.stroke();
      const rg = g.createRadialGradient(dotX, dotY, 0, dotX, dotY, 90 * u); rg.addColorStop(0, `rgba(255,236,190,${flash})`); rg.addColorStop(1, 'rgba(255,200,87,0)'); g.globalAlpha = 1; g.fillStyle = rg; g.fillRect(dotX - 90 * u, dotY - 90 * u, 180 * u, 180 * u);
      g.globalCompositeOperation = 'source-over';
    }
    // the line under it settles to the wordmark's width and the strap rises in
    const lk = sstep(prog(t, T_LINE[0], T_LINE[1]));
    if (lk > 0) { g.globalAlpha = lk; txt(LINE, W / 2, lineY + mS * 0.48 + (1 - lk) * 14 * u, Math.round(mS * 0.3), 400, SOFT, 'center', mS * 0.012); g.globalAlpha = 1; }

    // the label, small, bottom right
    txt(LABEL, W - 22 * u, H - 20 * u, Math.round(15 * u), 500, 'rgba(184,198,212,0.8)', 'right', 0.3);
    hudTex.needsUpdate = true;
    renderer.render(scene, cam);
  }
  function dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
