// Beat 5 of the data-centres film 2, "Share it" (6 s). It picks up where the path left off: one solid ink path, the
// small code card at its end and three plain devices, each lit teal. The camera pulls back and the devices become the
// first three houses of a small town drawn as a grid of windows around the card. Then other lights come in from the
// edges along several roads, one by one at first, then many: each one that arrives lights a home's window amber, and a
// copy of the same card flies out to it and lights its second window teal (the code, running there). The card is never
// rebuilt; it only sends copies. By 6 s the town is a warm, full grid. End state: every window lit, the card at the heart.
// render(t) is a pure function of t; randomness is a fixed-seed PRNG run once in create(). WebGL through the THREE passed
// in: one full-frame shader draws the ground and the town's warmth as it fills; a 2D canvas on a second quad carries the
// drawing and the type. A lab scene component (see ../harness.js). Apache-2.0. By the studio's scene-smith for
// c.productions-datacentres.
export const meta = {
  id: 'dc-town',
  title: 'Share it',
  beat: 'Beat 5 of film 2. Share the code openly, so nobody has to build it again: the path ends in a small town, and lights arrive from every side; each home that joins gets a copy of the same code, never rebuilt.',
  seconds: 6,
  sources: [
    { title: 'Dinis Cruz\'s brief for this film: site/productions/plans/2026-11-30-data-centres-cell.md', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/dev/site/productions/plans/2026-11-30-data-centres-cell.md' },
    { title: 'The film\'s own code, public', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio' },
  ],
};

// ---- Colours and type (the house look, as the cover) ----
const NAVY0 = '#0b1420', NAVY1 = '#12263a', INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5', SLATE = '#33496a';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const MONO = 'ui-monospace, "SFMono-Regular", Menlo, Consolas, "DejaVu Sans Mono", monospace';
const LABEL = 'Drawn by code · voice made by AI · sources on the page';
const WORDS = 'share it';
// the card's own code, as on the path: four lines of plain structure, no secrets
const CODE = [
  [['for', 'k'], [' (', ''], ['const', 'k'], [' home ', ''], ['of', 'k'], [' homes) {', '']],
  [['  ', ''], ['const', 'k'], [' kwh = home.meter();', '']],
  [['  total += kwh;', '']],
  [['}', '']],
];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k;
const win = (t, a, b) => clamp((t - a) / (b - a)), ease = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };
const easeOut = (v) => 1 - Math.pow(1 - clamp(v), 3);
const mulberry = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// ---- Timing (s) ----
const T = { pull: [0.25, 1.7], words: [0.45, 1.05], morph: [0.8, 1.55], first: 1.75, solo: 7, soloEnd: 3.05, flood: [3.05, 5.0],
  copyDelay: 0.08, copyDur: 0.42, end: 6 };

// ---- The picture, in picture units (P: 1 unit = 1 px in portrait). The previous scene's end (world) maps into P by
// the final camera: P = SF + (world - FW) * Z. ----
const Z = 0.42, FW = [360, 870], SF = [360, 700];
const toP = (x, y) => [SF[0] + (x - FW[0]) * Z, SF[1] + (y - FW[1]) * Z];
const CARD_W = [130, 800, 460, 140];                                   // the card, where the path left it (world)
const CARD = [...toP(CARD_W[0], CARD_W[1]), CARD_W[2] * Z, CARD_W[3] * Z];
const CC = [CARD[0] + CARD[2] / 2, CARD[1] + CARD[3] / 2];
const DEV_W = { y: 1036, xs: [150, 370, 570] };                         // the three devices (world)
const PATH_TOP = 452;                                                  // the ink path, from under the words to the card

// the town: a grid of house cells (pitch 40 by 42), inside an uneven round outline, with a square cleared for the card
// and a lane for the path. Each house: (x, top y). House shape 30 by 30, two windows: amber (home), teal (the code).
const HP = 40, VP = 42, HW = 15, HH = 30, ROW0 = 752;
const houses = [], rnd = mulberry(20261130);
for (let r = -7; r <= 6; r++) for (let c = -8; c <= 8; c++) {
  const x = 360 + c * HP, y = ROW0 + r * VP, n = rnd();
  const ex = (x - 360) / 318, ey = (y + HH / 2 - 728) / 262;
  if (ex * ex + ey * ey > 1 + (n - 0.5) * 0.34) continue;
  if (x + HW > CARD[0] - 16 && x - HW < CARD[0] + CARD[2] + 16 && y + HH > CARD[1] - 14 && y < CARD[1] + CARD[3] + 8) continue;
  if (c === 0 && y < CARD[1]) continue;
  houses.push({ x, y, r, c, n });
}
// the three devices become the three houses just under the card
const DEV_H = [-2, 0, 2].map((c) => houses.find((h) => h.c === c && h.r === 0));

// roads in from the edges (off-screen starts, so both framings see them begin at the edge): each a gentle curve to a gate
// on the town's edge, on a street line (the gap under a row of houses)
const street = (r) => ROW0 + r * VP + HH + 6;
const ROADS = [
  { a: [-140, 470], b: [60, 520], gate: [70, street(-5)] },
  { a: [-140, 1000], b: [40, 900], gate: [50, street(2)] },
  { a: [860, 560], b: [680, 610], gate: [664, street(-3)] },
  { a: [860, 1060], b: [700, 930], gate: [668, street(3)] },
  { a: [150, 1260], b: [170, 1060], gate: [210, street(5)] },
  { a: [560, 1260], b: [560, 1070], gate: [520, street(5)] },
];
const bez = (a, b, c, k) => [(1 - k) * (1 - k) * a[0] + 2 * (1 - k) * k * b[0] + k * k * c[0], (1 - k) * (1 - k) * a[1] + 2 * (1 - k) * k * b[1] + k * k * c[1]];
for (const R of ROADS) { R.pts = []; for (let i = 0; i <= 24; i++) R.pts.push(bez(R.a, R.b, R.gate, i / 24)); }

// each other house: the nearest gate's road, then along its street to the house, then up its door. Arrival order: near
// the card first, a little shuffled; seven one by one, then the rest faster and faster.
const others = houses.filter((h) => !DEV_H.includes(h));
for (const h of others) h.d = Math.hypot(h.x - CC[0], (h.y - CC[1]) * 1.15) + h.n * 90;
others.sort((a, b) => a.d - b.d);
// the solo seven come from different roads, so the roads draw in one by one
const soloRoads = [0, 2, 4, 1, 3, 5, 2];
others.forEach((h, i) => {
  let ri; if (i < T.solo) ri = soloRoads[i];
  else { let best = 1e9; ROADS.forEach((R, j) => { const d = Math.hypot(R.gate[0] - h.x, R.gate[1] - h.y); if (d < best) { best = d; ri = j; } }); }
  const R = ROADS[ri], sy = street(h.r);
  const pts = [...R.pts, [R.gate[0], sy], [h.x, sy], [h.x, h.y + HH]];
  let len = 0; const cum = [0]; for (let j = 1; j < pts.length; j++) { len += Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]); cum.push(len); }
  const ta = i < T.solo ? lerp(T.first, T.soloEnd, i / (T.solo - 1)) : lerp(T.flood[0], T.flood[1], Math.pow((i - T.solo + 1) / (others.length - T.solo), 0.72));
  const dur = clamp(len / 620, 0.75, 1.5);
  Object.assign(h, { i, ri, pts, cum, len, ta, t0: ta - dur, amber: true });
});
for (const h of DEV_H) Object.assign(h, { ta: -1, dev: true });
export const numbers = { HOUSES: houses.length };

// ---- Layouts: B maps picture units to the layout's screen; type in layout px ----
const LAY = {
  P: { W: 720, H: 1280, B: [1, 0, 0], label: [18, 200, 26, 24], words: { x: 360, base: 392, size: 96, align: 'center' } },
  L: { W: 1280, H: 720, B: [0.9, 880 - 360 * 0.9, 392 - 728 * 0.9], label: [40, 26, 22, 22], words: { x: 92, base: 404, size: 104, align: 'left' } },
};

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor(NAVY0, 1);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene(), quad = new THREE.PlaneGeometry(2, 2);
  const v3 = (hex) => new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));
  const U = { uRes: { value: new THREE.Vector2(720, 1280) }, uC: { value: new THREE.Vector2(360, 728) }, uR: { value: new THREE.Vector2(320, 270) },
    uWarm: { value: 0 }, uTeal: { value: 0 }, uNavy0: { value: v3(NAVY0) }, uNavy1: { value: v3(NAVY1) }, uAmber: { value: v3(AMBER) }, uTealC: { value: v3(TEAL) } };
  const mat = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float;
uniform vec2 uRes, uC, uR; uniform float uWarm, uTeal; uniform vec3 uNavy0, uNavy1, uAmber, uTealC;
void main() {
  vec2 fp = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec3 col = mix(uNavy0, uNavy1, smoothstep(0.0, 1.0, fp.y / uRes.y));
  float vig = length((fp / uRes - 0.5) * vec2(1.0, 0.8)); col *= 1.0 - 0.25 * smoothstep(0.35, 0.85, vig);
  // the town's warmth: an uneven pool that grows with the lit windows
  vec2 d = (fp - uC) / uR; float e = length(d);
  col += uAmber * uWarm * (0.16 * exp(-e * e * 1.6) + 0.05 * exp(-e * 1.1));
  // the code at its heart: a cooler core round the card
  vec2 dc = (fp - (uC - vec2(0.0, uR.y * 0.1))) / (uR * 0.45);
  col += uTealC * uTeal * 0.07 * exp(-dot(dc, dc));
  gl_FragColor = vec4(col, 1.0);
}` });
  const bg = new THREE.Mesh(quad, mat); bg.frustumCulled = false; scene.add(bg);
  const hud = document.createElement('canvas'), g = hud.getContext('2d'), tex = new THREE.CanvasTexture(hud);
  tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const hudMat = new THREE.ShaderMaterial({ uniforms: { map: { value: tex } }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = texture2D(map, vUv); }' });
  const hudMesh = new THREE.Mesh(quad, hudMat); hudMesh.frustumCulled = false; hudMesh.renderOrder = 1; scene.add(hudMesh);
  const rgba = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
  const glow = (x, y, r, hex, a) => { if (a <= 0.003) return; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, rgba(hex, a)); gr.addColorStop(1, rgba(hex, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); };

  // the camera: from the previous scene's frame (world) back to the town (P). Screen-in-P = S + (p - SF) * k.
  const cam = (t) => { const p = ease(win(t, T.pull[0], T.pull[1])); const k = Math.exp(lerp(Math.log(1 / Z), 0, p)); return { p, k, sx: lerp(FW[0], SF[0], p), sy: lerp(FW[1], SF[1], p) }; };

  const housePath = (x, y) => { g.beginPath(); g.moveTo(x - HW, y + HH); g.lineTo(x + HW, y + HH); g.lineTo(x + HW, y + 13); g.lineTo(x, y); g.lineTo(x - HW, y + 13); g.closePath(); };
  // the devices, as the path drew them, in world units around (cx, bottom)
  const device = (kind, cx, by) => {
    if (kind === 0) return { scr: [cx - 82, by - 112, 164, 98], light: [cx, by - 106], base: true };
    if (kind === 1) return { scr: [cx - 50, by - 136, 100, 136], light: [cx, by - 128], r: 12 };
    return { scr: [cx - 30, by - 116, 60, 116], light: [cx, by - 108], r: 12 };
  };
  const drawCard = (x, y, w, h, s, lw, flash) => {
    g.fillStyle = 'rgba(11,20,32,0.96)'; g.strokeStyle = flash > 0 ? `rgba(${Math.round(lerp(244, 95, flash))},${Math.round(lerp(241, 208, flash))},${Math.round(lerp(232, 197, flash))},1)` : INK;
    g.lineWidth = lw; g.beginPath(); g.roundRect(x, y, w, h, 10 * s); g.fill(); g.stroke();
    const size = 24 * s, lh = size * 1.22, pad = 22 * s; g.font = `500 ${size}px ${MONO}`; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    CODE.forEach((line, i) => { let cx = x + pad; const by = y + 20 * s + size * 0.95 + i * lh;
      for (const [str, k] of line) { g.fillStyle = k ? TEAL : INK; g.fillText(str, cx, by); cx += g.measureText(str).width; } });
  };

  let size = '';
  function render(time, w, h) {
    const t = reduced ? T.end : clamp(time, 0, T.end), L = h >= w ? LAY.P : LAY.L;
    if (`${w}x${h}` !== size) { size = `${w}x${h}`; renderer.setSize(w, h, false); hud.width = w; hud.height = h; }
    const sc = w / L.W, [bs, bx, by] = L.B, C = cam(t), k = C.k;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h);
    // picture transform: P -> layout screen -> pixels
    const m = sc * bs * k;
    g.setTransform(m, 0, 0, m, sc * (bx + bs * (C.sx - SF[0] * k)), sc * (by + bs * (C.sy - SF[1] * k)));
    const toS = (x, y) => [sc * (bx + bs * (C.sx + (x - SF[0]) * k)), sc * (by + bs * (C.sy + (y - SF[1]) * k))];
    const px = 1 / (sc * bs * k);                              // one screen pixel in P units, now

    // how many windows are lit: drives the warmth
    let litA = 0, litT = 0;
    for (const hs of houses) { litA += hs.dev ? ease(win(t, T.morph[1], T.morph[1] + 0.4)) : ease(win(t, hs.ta, hs.ta + 0.25)); litT += hs.dev ? 1 : ease(win(t, hs.ta + T.copyDelay + T.copyDur - 0.05, hs.ta + T.copyDelay + T.copyDur + 0.2)); }
    const fill = (litA + litT) / (2 * houses.length);
    const [cxs, cys] = toS(360, 728);
    U.uRes.value.set(w, h); U.uC.value.set(cxs, cys); U.uR.value.set(330 * sc * bs * k, 290 * sc * bs * k);
    U.uWarm.value = 0.12 + 1.5 * fill; U.uTeal.value = lerp(0.6, 1, fill) * ease(win(t, 0, 0.4) + 1);

    const townA = ease(win(C.p, 0.5, 0.95));                     // the town's cells come up as the camera pulls back
    // the roads: each draws in with its first light, then stays as a faint line
    g.lineCap = 'round'; g.lineJoin = 'round';
    ROADS.forEach((R, j) => {
      const first = others.find((hs) => hs.ri === j); if (!first) return;
      const roadLen = first.cum[R.pts.length - 1], p = clamp((t - first.t0) / (first.ta - first.t0) * first.len / roadLen);
      if (p <= 0) return;
      const n = p * (R.pts.length - 1), mI = Math.floor(n);
      g.strokeStyle = rgba(INK, 0.30); g.lineWidth = 2.2 * px; g.beginPath(); g.moveTo(R.pts[0][0], R.pts[0][1]);
      for (let i = 1; i <= mI; i++) g.lineTo(R.pts[i][0], R.pts[i][1]);
      if (mI < R.pts.length - 1) { const a = R.pts[mI], b = R.pts[mI + 1], f = n - mI; g.lineTo(lerp(a[0], b[0], f), lerp(a[1], b[1], f)); }
      g.stroke();
      // once people have come along it, the road keeps a warm trace: more traffic, warmer
      const used = others.filter((hs) => hs.ri === j && t > hs.ta).length / Math.max(1, others.filter((hs) => hs.ri === j).length);
      if (used > 0) { g.strokeStyle = rgba(AMBER, 0.32 * used); g.lineWidth = 3 * px; g.beginPath(); g.moveTo(R.pts[0][0], R.pts[0][1]); for (let i = 1; i <= mI && i < R.pts.length; i++) g.lineTo(R.pts[i][0], R.pts[i][1]); g.stroke(); }
    });
    // the streets: faint lines under each row, once the town is there
    if (townA > 0) {
      g.strokeStyle = rgba(INK, 0.07 * townA); g.lineWidth = 1.2 * px;
      for (let r = -7; r <= 6; r++) { const row = houses.filter((hs) => hs.r === r); if (!row.length) continue;
        const x0 = Math.min(...row.map((hs) => hs.x)) - 22, x1 = Math.max(...row.map((hs) => hs.x)) + 22, y = street(r);
        g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); }
    }
    // the ink path: from where the trails met down to the card, reaching up to the words as the camera pulls back
    { const top = lerp(toP(360, 726)[1], PATH_TOP, ease(win(t, 0.4, 1.5)));
      g.strokeStyle = INK; g.lineWidth = lerp(7 * Z, 5, C.p); g.beginPath(); g.moveTo(360, top); g.lineTo(360, CARD[1]); g.stroke(); }

    // the houses
    const morph = ease(win(t, T.morph[0], T.morph[1]));
    g.globalCompositeOperation = 'source-over';
    for (const hs of houses) {
      const a = hs.dev ? morph : townA; if (a <= 0) continue;
      const am = hs.dev ? ease(win(t, T.morph[1], T.morph[1] + 0.4)) : ease(win(t, hs.ta, hs.ta + 0.25));
      const tc = hs.ta + T.copyDelay + T.copyDur, te = hs.dev ? 1 : ease(win(t, tc - 0.05, tc + 0.2));
      const flash = hs.dev ? 0 : Math.max(0, 1 - Math.abs(t - hs.ta - 0.05) / 0.25);
      g.globalAlpha = a;
      housePath(hs.x, hs.y); g.fillStyle = rgba(NAVY0, 0.9); g.fill();
      g.fillStyle = rgba(AMBER, 0.06 * am); g.fill();
      g.lineWidth = lerp(1.4, 2, am) * Math.max(px, 0.5);
      g.strokeStyle = am > 0 ? rgba(AMBER, lerp(0.22, 0.9, am)) : rgba(INK, 0.24);
      g.stroke();
      // windows: dark slate when empty
      const wy = hs.y + 15, ww = 8, wh = 9;
      g.fillStyle = rgba(SLATE, 0.55); g.fillRect(hs.x - 11, wy, ww, wh); g.fillRect(hs.x + 3, wy, ww, wh);
      if (am > 0) { g.fillStyle = `rgba(255,${Math.round(lerp(200, 236, flash))},${Math.round(lerp(120, 200, flash))},${am})`; g.fillRect(hs.x - 11, wy, ww, wh); }
      if (te > 0) { g.fillStyle = rgba('#8ff0e6', te); g.fillRect(hs.x + 3, wy, ww, wh); }
    }
    g.globalAlpha = 1;
    // window glow, added
    g.globalCompositeOperation = 'lighter';
    for (const hs of houses) {
      const a = hs.dev ? morph : townA; if (a <= 0) continue;
      const am = hs.dev ? ease(win(t, T.morph[1], T.morph[1] + 0.4)) : ease(win(t, hs.ta, hs.ta + 0.25));
      const tc = hs.ta + T.copyDelay + T.copyDur, te = hs.dev ? 1 : ease(win(t, tc - 0.05, tc + 0.2));
      const flash = hs.dev ? 0 : Math.max(0, 1 - Math.abs(t - hs.ta - 0.05) / 0.3);
      glow(hs.x - 7, hs.y + 19, 16 + 18 * flash, AMBER, a * am * (0.22 + 0.4 * flash));
      glow(hs.x + 7, hs.y + 19, 13, TEAL, a * te * 0.22);
      // a ring opening as each of the first few homes joins
      if (!hs.dev && hs.i < T.solo) { const rp = win(t, hs.ta, hs.ta + 0.8); if (rp > 0 && rp < 1) {
        g.strokeStyle = rgba(AMBER, 0.55 * (1 - rp)); g.lineWidth = 1.5 * px; g.beginPath(); g.arc(hs.x, hs.y + 17, 10 + rp * (hs.i < T.solo ? 46 : 20), 0, 7); g.stroke(); } }
    }
    g.globalCompositeOperation = 'source-over';

    // the devices, fading into their houses; their teal lights travel to the houses' teal windows
    DEV_W.xs.forEach((cx, i) => {
      const d = device(i, cx, DEV_W.y), hsd = DEV_H[i], fade = 1 - morph;
      const [lx, ly] = toP(...d.light), tx = hsd.x + 7, ty = hsd.y + 19.5, mv = ease(win(t, T.morph[0] - 0.1, T.morph[1]));
      const lpx = lerp(lx, tx, mv), lpy = lerp(ly, ty, mv);
      if (fade > 0) {
        g.save(); g.globalAlpha = fade; g.strokeStyle = INK; g.lineWidth = 3 * Z; g.lineJoin = 'round'; g.fillStyle = 'rgba(11,20,32,0.9)';
        const [x, y] = toP(d.scr[0], d.scr[1]), sw = d.scr[2] * Z, sh = d.scr[3] * Z, s = Z;
        if (d.base) { g.beginPath(); g.roundRect(x, y, sw, sh, 6 * s); g.fill(); g.stroke();
          const yb = toP(0, DEV_W.y)[1]; g.beginPath(); g.moveTo(x - 16 * s, y + sh + 4 * s); g.lineTo(x + sw + 16 * s, y + sh + 4 * s); g.lineTo(x + sw + 8 * s, yb); g.lineTo(x - 8 * s, yb); g.closePath(); g.fill(); g.stroke(); }
        else { g.beginPath(); g.roundRect(x, y, sw, sh, d.r * s); g.fill(); g.stroke(); }
        const ix = x + (d.base ? 14 : 12) * s, iy = y + (d.base ? 20 : 26) * s, iw = sw - (d.base ? 28 : 24) * s;
        [0.85, 0.7, 0.5, 0.12].forEach((f, j) => { g.fillStyle = rgba(j < 2 ? TEAL : INK, 0.75); g.fillRect(ix + (j === 1 || j === 2 ? 8 * s : 0), iy + j * 12 * s, iw * f * (j === 1 || j === 2 ? 0.88 : 1), 5 * s); });
        g.restore();
      }
      if (fade > 0.02) { g.globalCompositeOperation = 'lighter'; glow(lpx, lpy, 50 * Z * lerp(1, 0.4, mv), TEAL, 0.5 * fade); g.globalCompositeOperation = 'source-over';
        g.fillStyle = rgba(TEAL, fade); g.beginPath(); g.arc(lpx, lpy, lerp(6 * Z, 3, mv), 0, 7); g.fill();
        g.fillStyle = rgba('#e6fffb', fade); g.beginPath(); g.arc(lpx, lpy, lerp(2 * Z, 1.5, mv), 0, 7); g.fill(); }
    });

    // the lights coming in: an amber spark with a short tail, along its road, its street and up to its door
    g.globalCompositeOperation = 'lighter';
    for (const hs of others) {
      const p = (t - hs.t0) / (hs.ta - hs.t0); if (p <= 0 || p >= 1.02) continue;
      const pos = (q) => { const dist = easeOut(q) * 0.25 + q * 0.75; const s = clamp(dist) * hs.len; let j = 1; while (j < hs.cum.length - 1 && hs.cum[j] < s) j++;
        const a = hs.pts[j - 1], b = hs.pts[j], f = (s - hs.cum[j - 1]) / Math.max(1e-6, hs.cum[j] - hs.cum[j - 1]); return [lerp(a[0], b[0], f), lerp(a[1], b[1], f)]; };
      const [x, y] = pos(Math.min(1, p));
      const fadeIn = clamp(p * 6);
      for (let j = 1; j <= 5; j++) { const [tx, ty] = pos(Math.max(0, p - j * 0.022)); g.fillStyle = rgba(TEAL, 0.26 * fadeIn * (1 - j / 6)); g.beginPath(); g.arc(tx, ty, (2.8 - j * 0.3) * px, 0, 7); g.fill(); }
      const big = hs.i < T.solo ? 1.7 : 1; glow(x, y, 14 * px * big, TEAL, 0.42 * fadeIn * (big > 1 ? 1.3 : 1)); g.fillStyle = rgba('#e6fffb', fadeIn); g.beginPath(); g.arc(x, y, 2.6 * px * big, 0, 7); g.fill();
    }
    g.globalCompositeOperation = 'source-over';
    // the copies: the same card, small, dashed teal, flying out from the card to each home that joined
    g.setLineDash([4 * px, 3 * px]);
    for (const hs of others) {
      const p = win(t, hs.ta + T.copyDelay, hs.ta + T.copyDelay + T.copyDur); if (p <= 0 || p >= 1) continue;
      const e = ease(p), tx = hs.x + 7, ty = hs.y + 19.5, fx = clamp(tx, CARD[0] + 20, CARD[0] + CARD[2] - 20), fy = ty < CC[1] ? CARD[1] : CARD[1] + CARD[3];
      const mx = lerp(fx, tx, 0.5), my = Math.min(fy, ty) - 18 - 0.2 * Math.abs(tx - fx);
      const qx = (1 - e) * (1 - e) * fx + 2 * (1 - e) * e * mx + e * e * tx, qy = (1 - e) * (1 - e) * fy + 2 * (1 - e) * e * my + e * e * ty;
      const cw = lerp(26, 9, e), ch = lerp(11, 9, e);
      g.strokeStyle = rgba(TEAL, 0.95); g.lineWidth = 1.6 * px; g.beginPath(); g.roundRect(qx - cw / 2, qy - ch / 2, cw, ch, 3); g.stroke();
      g.fillStyle = rgba(TEAL, 0.6); g.fillRect(qx - cw / 2 + 3, qy - 1.5, Math.max(0, cw - 6) * 0.8, 1.6 * px);
    }
    g.setLineDash([]);

    // the card: one, never rebuilt; its outline flashes teal each time a copy leaves
    let flash = 0; for (const hs of others) { const d = t - (hs.ta + T.copyDelay); if (d > -0.02 && d < 0.3) flash = Math.max(flash, 1 - d / 0.3); }
    g.globalCompositeOperation = 'lighter'; glow(CC[0], CC[1], 150, TEAL, 0.10 + 0.08 * flash); g.globalCompositeOperation = 'source-over';
    drawCard(CARD[0], CARD[1], CARD[2], CARD[3], Z, Math.max(2.4 * px, 3 * Z), Math.min(1, flash));

    // ---- type, in layout px ----
    g.setTransform(sc, 0, 0, sc, 0, 0);
    { const [lx, ly, ls, lmin] = L.label; let fs = ls; g.font = `400 ${fs}px ${FONT}`; const lw = g.measureText(LABEL).width, room = (L.W >= L.H ? 576 : L.W - 2 * lx);
      if (lw > room) { fs = Math.max(lmin, Math.floor(fs * room / lw * 10) / 10); g.font = `400 ${fs}px ${FONT}`; }
      g.fillStyle = 'rgba(244,241,232,0.7)'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText(LABEL, lx, ly); }
    { const W = L.words, a = ease(win(t, T.words[0], T.words[1])); if (a > 0) {
      g.save(); g.globalAlpha = a; g.font = `700 ${W.size}px ${FONT}`; g.textAlign = W.align; g.textBaseline = 'alphabetic';
      const y = W.base + 14 * (1 - easeOut(win(t, T.words[0], T.words[1] + 0.2)));
      g.shadowColor = 'rgba(11,20,32,0.9)'; g.shadowBlur = 18; g.fillStyle = INK; g.fillText(WORDS, W.x, y); g.shadowBlur = 0; g.fillText(WORDS, W.x, y);
      g.restore(); } }

    tex.needsUpdate = true; renderer.render(scene, camera);
  }
  return { render, dispose() { quad.dispose(); mat.dispose(); hudMat.dispose(); tex.dispose(); renderer.dispose(); } };
}
