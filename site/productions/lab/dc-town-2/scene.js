// Beat 5 of the data-centres film 2, "Share it" (6 s). It picks up exactly where the path left off (dc-path at 17 s,
// portrait): the solid ink path from where the trails met, the code card at its end and three plain devices under it,
// each lit teal. The camera eases back a little: the card is at the heart of a small town of low buildings (two to four
// floors, a few large windows each, flat, pitched, stepped and saw-tooth roofs), its windows already warm: people's lives,
// lights on, before anything arrives. The three devices shrink into windows of three buildings. Then, building by
// building, the card sends a copy of itself, and it lands as a small screen in one window: a tiny laptop, tablet or
// phone, the devices people already have, glowing teal. Small warm lights walk in along the streets (people arriving);
// they light nothing. The card never moves and is never rebuilt. The town's lights never change: only the code arrives.
// End state: the same warm town, a small teal screen in every building, the card at its heart. No legend, no number.
// Nothing is drawn in y 880 to 1100 (captions).
// render(t) is a pure function of t; randomness is a fixed-seed PRNG run once at load. WebGL through the THREE passed
// in: one full-frame shader draws the ground and the town's warmth; a 2D canvas on a second quad carries the drawing and
// the type. A lab scene component (see ../harness.js). Apache-2.0. By the studio's scene-smith for
// c.productions-datacentres.
export const meta = {
  id: 'dc-town-2',
  title: 'Share it',
  beat: 'Beat 5 of film 2. Share the code openly, so nobody has to build it again: the path ends in a small town, and the one card sends a copy of itself to every building, where it runs on a device people already have, never rebuilt.',
  seconds: 6,
  sources: [
    { title: 'Dinis Cruz\'s brief for this film: site/productions/plans/2026-11-30-data-centres-cell.md', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/dev/site/productions/plans/2026-11-30-data-centres-cell.md' },
    { title: 'The film\'s own code, public', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio' },
  ],
};

// ---- Colours and type (the house look, as the cover) ----
const NAVY0 = '#0b1420', INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5', SLATE = '#33496a';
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
const T = { pull: [0.2, 1.6], words: [0.45, 1.05], morph: [0.7, 1.5], joins: [1.6, 2.2, 2.75, 3.25, 3.7, 4.05], fill: 5.2,
  copyLead: 0.15, copyDur: 0.5, end: 6 };

// ---- The previous scene's end (world = dc-path's portrait frame at 17 s) ----
const CARD_W = [130, 562, 460, 152], MEET = [360, 500];                 // its card and where its trails met
const DEV_W = { y: 834, xs: [214, 360, 500], s: 0.6 };                   // its three devices
// ---- The picture, in picture units (P: 1 unit = 1 px in portrait). World maps into P by the final camera:
// P = SF + (world - FW) * Z. The card ends a little smaller than on the path, large enough for its code to show. ----
const Z = 0.62, FW = [360, 638], SF = [360, 680];
const toP = (x, y) => [SF[0] + (x - FW[0]) * Z, SF[1] + (y - FW[1]) * Z];
const CARD = [...toP(CARD_W[0], CARD_W[1]), CARD_W[2] * Z, CARD_W[3] * Z];
const CC = [CARD[0] + CARD[2] / 2, CARD[1] + CARD[3] / 2];
const PATH_TOP = 452, CLIP_Y = 878;

// ---- The town: nine low buildings in two rows around the card, the back street at y 600, the front at y 858.
// x0, x1, ground, floors, roof (flat, pitch, step, saw); a few large windows per floor. ----
const FLOOR = 30, rnd = mulberry(20261130);
const SPEC = [
  [30, 150, 600, 3, 'flat', 3], [168, 322, 600, 2, 'saw', 4], [398, 492, 600, 4, 'step', 2], [512, 690, 600, 2, 'pitch', 4],
  [26, 136, 858, 2, 'flat', 3], [154, 292, 858, 3, 'flat', 4], [312, 410, 858, 2, 'step', 2], [430, 580, 858, 3, 'flat', 4], [598, 694, 858, 2, 'flat', 2],
];
const buildings = SPEC.map(([x0, x1, gy, floors, roof, nw], i) => {
  const top = gy - floors * FLOOR, cx = (x0 + x1) / 2, wins = [], door = { x: cx - 7, y: gy - 22, w: 14, h: 22 };
  for (let f = 0; f < floors; f++) {
    const wy = gy - (f + 1) * FLOOR + 8, ww = 16, wh = 15, span = x1 - x0 - 24 - ww;
    for (let c = 0; c < nw; c++) {
      const wx = x0 + 12 + (nw === 1 ? span / 2 : span * c / (nw - 1));
      if (f === 0 && Math.abs(wx + ww / 2 - cx) < 17) continue;          // the door's place
      wins.push({ x: wx, y: wy, w: ww, h: wh, r: rnd() });
    }
  }
  if (roof === 'step') { const i0 = (x1 - x0) * 0.22; wins.push({ x: cx - 8, y: top - 26 + 6, w: 16, h: 14, r: rnd() }); return { i, x0, x1, gy, top, cx, roof, wins, door, step: [x0 + i0, x1 - i0, top - 26] }; }
  return { i, x0, x1, gy, top, cx, roof, wins, door };
});
// one window per building is where the copy lands (a little larger, to hold a small device); all lit amber; a few dark
for (const b of buildings) { const order = b.wins.map((w, j) => j).sort((a, c) => b.wins[a].r - b.wins[c].r);
  order.forEach((j, k) => { const wn = b.wins[j]; wn.teal = k === 0; wn.off = k > 0 && wn.r > 0.9;
    if (wn.teal) { wn.x -= 4; wn.y -= 4; wn.w = 24; wn.h = 22; } });
  b.kind = 0; }

// the three devices settle into the front-row buildings nearest them; the other six join one by one from the edges
const DEV_B = [5, 6, 7].map((i) => buildings[i]);
const others = [3, 1, 4, 8, 0, 2].map((i) => buildings[i]);
DEV_B.forEach((b, i) => Object.assign(b, { dev: true, tj: T.morph[1], kind: i }));
others.forEach((b, k) => Object.assign(b, { tj: T.joins[k], kind: [2, 0, 1, 2, 0, 1][k] }));
// small warm lights walk in along the streets to the doors (people arriving); they light nothing. The first into each
// building comes just before its copy of the card.
const sparks = [];
for (const b of buildings) {
  const amber = b.wins.filter((w) => !w.teal && !w.off).sort((a, c) => a.r - c.r);
  amber.forEach((w, k) => {
    const ta = k === 0 && !b.dev ? b.tj : lerp(b.tj + 0.25, T.fill, Math.pow((k + rnd() * 0.6) / amber.length, 0.9));
    w.ta = ta; const fromLeft = b.cx < 360 ? true : b.cx > 360 ? false : rnd() < 0.5, ex = fromLeft ? -30 : 750;
    const len = Math.abs(b.cx - ex), dur = clamp(len / 380, 0.7, 1.4);
    sparks.push({ b, ta, t0: ta - dur, ex, first: k === 0 && !b.dev });
  });
  b.tc = b.dev ? -1 : b.tj + T.copyLead + T.copyDur;                     // the copy lands: a small screen in its window
}
if (Math.max(...sparks.map((s) => s.ta)) > 5.4) throw new Error('the town fills too late');

// ---- Layouts: B maps picture units to the layout's screen; type in layout px ----
const LAY = {
  P: { W: 720, H: 1280, B: [1, 0, 0], clip: CLIP_Y, label: [18, 200, 26, 24], words: { x: 360, base: 392, size: 96, align: 'center' } },
  L: { W: 1280, H: 720, B: [1, 520, -318], clip: 720, label: [40, 26, 22, 22], words: { x: 92, base: 366, size: 104, align: 'left' } }, // 16:9: lifted 38 px so the front row stands clear of the words band
};

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor(NAVY0, 1);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene(), quad = new THREE.PlaneGeometry(2, 2);
  const v3 = (hex) => new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));
  const U = { uRes: { value: new THREE.Vector2(720, 1280) }, uC: { value: new THREE.Vector2(360, 700) }, uR: { value: new THREE.Vector2(340, 200) },
    uWarm: { value: 0 }, uTeal: { value: 0 }, uNavy0: { value: v3(NAVY0) }, uNavy1: { value: v3('#12263a') }, uAmber: { value: v3(AMBER) }, uTealC: { value: v3(TEAL) } };
  const mat = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float;
uniform vec2 uRes, uC, uR; uniform float uWarm, uTeal; uniform vec3 uNavy0, uNavy1, uAmber, uTealC;
void main() {
  vec2 fp = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec3 col = mix(uNavy0, uNavy1, smoothstep(0.0, 1.0, fp.y / uRes.y));
  float vig = length((fp / uRes - 0.5) * vec2(1.0, 0.8)); col *= 1.0 - 0.25 * smoothstep(0.35, 0.85, vig);
  // the town's warmth on the night, growing as windows light; a cooler core round the card
  vec2 d = (fp - uC) / uR; float e = length(d);
  col += uAmber * uWarm * (0.13 * exp(-e * e * 1.5) + 0.04 * exp(-e * 1.1));
  vec2 dc = (fp - uC) / (uR * vec2(0.5, 0.45));
  col += uTealC * uTeal * 0.06 * exp(-dot(dc, dc));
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

  // the camera: from the path's last frame (world) back to the town (P). Screen-in-P = S + (p - SF) * k.
  const cam = (t) => { const p = ease(win(t, T.pull[0], T.pull[1])); const k = Math.exp(lerp(Math.log(1 / Z), 0, p)); return { p, k, sx: lerp(FW[0], SF[0], p), sy: lerp(FW[1], SF[1], p) }; };
  // the devices, as the path drew them, in world units around (cx, bottom)
  const device = (kind, cx, by, s) => {
    if (kind === 0) return { scr: [cx - 82 * s, by - 112 * s, 164 * s, 98 * s], light: [cx, by - 106 * s], base: true };
    if (kind === 1) return { scr: [cx - 50 * s, by - 136 * s, 100 * s, 136 * s], light: [cx, by - 128 * s], r: 12 * s };
    return { scr: [cx - 30 * s, by - 116 * s, 60 * s, 116 * s], light: [cx, by - 108 * s], r: 12 * s };
  };
  const drawCard = (x, y, w, h, s, lw, flash) => {
    g.fillStyle = 'rgba(11,20,32,0.97)'; g.strokeStyle = `rgb(${Math.round(lerp(244, 95, flash))},${Math.round(lerp(241, 208, flash))},${Math.round(lerp(232, 197, flash))})`;
    g.lineWidth = lw; g.beginPath(); g.roundRect(x, y, w, h, 10 * s); g.fill(); g.stroke();
    const size = 24 * s, lh = size * 1.18, pad = 22 * s; g.font = `500 ${size}px ${MONO}`; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    CODE.forEach((line, i) => { let cx = x + pad; const by = y + 20 * s + size * 0.95 + i * lh;
      for (const [str, k] of line) { g.fillStyle = k ? TEAL : INK; g.fillText(str, cx, by); cx += g.measureText(str).width; } });
  };
  const outline = (b) => {
    const { x0, x1, top, gy } = b; g.beginPath(); g.moveTo(x0, gy); g.lineTo(x0, top);
    if (b.roof === 'pitch') { g.lineTo(x0 + (x1 - x0) * 0.62, top - 20); g.lineTo(x1, top); }
    else if (b.roof === 'saw') { const n = 3, wd = (x1 - x0) / n; for (let i = 0; i < n; i++) { g.lineTo(x0 + i * wd, top - 14); g.lineTo(x0 + (i + 1) * wd, top); } }
    else if (b.roof === 'step') { const [s0, s1, sy] = b.step; g.lineTo(s0, top); g.lineTo(s0, sy); g.lineTo(s1, sy); g.lineTo(s1, top); g.lineTo(x1, top); }
    else { g.lineTo(x0 - 3, top); g.lineTo(x0 - 3, top - 5); g.lineTo(x1 + 3, top - 5); g.lineTo(x1 + 3, top); g.lineTo(x1, top); }
    g.lineTo(x1, gy); g.closePath();
  };
  const landed = (b, t) => b.dev ? 1 : ease(win(t, b.tc - 0.05, b.tc + 0.25));            // the copy's screen, 0..1
  const pop = (b, t) => b.dev ? 0 : Math.max(0, 1 - Math.abs(t - b.tc - 0.05) / 0.35);
  // a device outline (the path's shapes), centred on cx, standing on by, at scale s; screen: 0 code lines .. 1 teal glow
  const drawDevice = (kind, cx, by, s, a, lw, screen) => {
    const d = device(kind, cx, by, s), [x, y, w, h] = d.scr;
    g.save(); g.globalAlpha = a; g.strokeStyle = INK; g.lineWidth = lw; g.lineJoin = 'round'; g.fillStyle = 'rgba(11,20,32,0.95)';
    if (d.base) { g.beginPath(); g.roundRect(x, y, w, h, 6 * s); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(x - 16 * s, y + h + 4 * s); g.lineTo(x + w + 16 * s, y + h + 4 * s); g.lineTo(x + w + 8 * s, by); g.lineTo(x - 8 * s, by); g.closePath(); g.fill(); g.stroke(); }
    else { g.beginPath(); g.roundRect(x, y, w, h, d.r); g.fill(); g.stroke(); }
    const ix = x + (d.base ? 14 : 12) * s, iy = y + (d.base ? 20 : 26) * s, iw = w - (d.base ? 28 : 24) * s;
    if (screen < 1) [0.85, 0.7, 0.5, 0.12].forEach((f, j) => { g.fillStyle = rgba(j < 2 ? TEAL : INK, 0.75 * (1 - screen)); g.fillRect(ix + (j === 1 || j === 2 ? 8 * s : 0), iy + j * 12 * s, iw * f * (j === 1 || j === 2 ? 0.88 : 1), 5 * s); });
    if (screen > 0) { const m = lw * 0.9; g.fillStyle = rgba('#8ff0e6', 0.92 * screen); g.fillRect(x + m, y + m, w - 2 * m, h - 2 * m); }
    g.restore(); return d;
  };
  // where a building's small device stands: inside its copy window, scaled to fit
  const SMALL = [0.13, 0.13, 0.155];
  const slot = (b) => { const wn = b.wins.find((w) => w.teal); return [wn.x + wn.w / 2, wn.y + wn.h - 2 - (b.kind === 0 ? 0 : 0), SMALL[b.kind]]; };

  let size = '';
  function render(time, w, h) {
    const t = reduced ? T.end : clamp(time, 0, T.end), L = h >= w ? LAY.P : LAY.L;
    if (`${w}x${h}` !== size) { size = `${w}x${h}`; renderer.setSize(w, h, false); hud.width = w; hud.height = h; tex.dispose(); /* a new size needs new texture storage: three keeps the first size otherwise, and the 16:9 switch would stretch the old picture */ }
    const sc = w / L.W, [bs, bx, by] = L.B, C = cam(t), k = C.k;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h);
    g.save(); g.beginPath(); g.rect(0, 0, w, L.clip * sc); g.clip();          // nothing in the caption band
    const m = sc * bs * k;
    g.setTransform(m, 0, 0, m, sc * (bx + bs * (C.sx - SF[0] * k)), sc * (by + bs * (C.sy - SF[1] * k)));
    const toS = (x, y) => [sc * (bx + bs * (C.sx + (x - SF[0]) * k)), sc * (by + bs * (C.sy + (y - SF[1]) * k))];
    const px = 1 / m;

    // how lit the town is: drives the warmth
    let te = 0; for (const b of buildings) te += landed(b, t) / buildings.length;
    const [cxs, cys] = toS(360, 720);
    U.uRes.value.set(w, h); U.uC.value.set(cxs, cys); U.uR.value.set(360 * m, 230 * m);
    const townW = (4 * ease(win(C.p, 0.35, 0.8)) + 5 * ease(win(C.p, 0.62, 0.95))) / 9;
    U.uWarm.value = 0.1 + 1.4 * townW; U.uTeal.value = 0.5 + 0.7 * te;

    // the town appears as the camera eases back (the front row only once it sits above the caption band)
    const backA = ease(win(C.p, 0.35, 0.8)), frontA = ease(win(C.p, 0.62, 0.95));
    g.lineCap = 'round'; g.lineJoin = 'round';
    // the two streets, running out to both edges: the roads the lights come in on
    for (const [gy, a] of [[600, backA], [858, frontA]]) if (a > 0) {
      g.strokeStyle = rgba(INK, 0.32 * a); g.lineWidth = 2 * px; g.beginPath(); g.moveTo(L === LAY.P ? -200 : -10, gy); g.lineTo(920, gy); g.stroke(); }
    // the ink path: from where the trails met down to the card, reaching up to the words as the camera eases back
    { const meet = toP(...MEET)[1], top = lerp(meet, PATH_TOP, ease(win(t, 0.4, 1.5)));
      g.strokeStyle = INK; g.lineWidth = 7 * Z; g.beginPath(); g.moveTo(360, top); g.lineTo(360, CARD[1]); g.stroke();
      const dot = 1 - ease(win(t, 0.4, 1.0)); if (dot > 0) { g.fillStyle = rgba(INK, dot); g.beginPath(); g.arc(360, meet, 8 * Z, 0, 7); g.fill(); } }

    // the buildings
    for (const b of buildings) {
      const a = b.gy > 700 ? frontA : backA; if (a <= 0) continue;
      g.globalAlpha = a; outline(b); g.fillStyle = '#14263a'; g.fill();
      g.strokeStyle = rgba(INK, 0.6); g.lineWidth = 2 * px; g.stroke();
      const d = b.door; g.fillStyle = rgba(SLATE, 0.7); g.fillRect(d.x, d.y, d.w, d.h);
      // the windows: lit from the start (people's lives); they never change
      for (const wn of b.wins) {
        g.fillStyle = wn.off ? rgba(SLATE, 0.6) : '#ffcc6e'; g.fillRect(wn.x, wn.y, wn.w, wn.h);
        if (!wn.off && !wn.teal) { g.fillStyle = rgba(NAVY0, 0.35); g.fillRect(wn.x + wn.w / 2 - 0.75, wn.y, 1.5, wn.h); }   // a glazing bar
      }
      g.globalAlpha = 1;
    }
    // window and door light, added
    g.globalCompositeOperation = 'lighter';
    for (const b of buildings) {
      const a = b.gy > 700 ? frontA : backA; if (a <= 0) continue;
      for (const wn of b.wins) if (!wn.off) glow(wn.x + wn.w / 2, wn.y + wn.h / 2, 22, AMBER, a * 0.16);
    }
    g.globalCompositeOperation = 'source-over';

    // the path's three devices shrink into windows of the three front buildings nearest them; then the copies' devices
    const morph = ease(win(t, T.morph[0] - 0.1, T.morph[1]));
    DEV_W.xs.forEach((cx, i) => {
      const b = DEV_B[i], [sx, sy, ss] = slot(b), [ox, oy] = toP(cx, DEV_W.y), os = DEV_W.s * Z;
      const x = lerp(ox, sx, morph), y = lerp(oy, sy, morph), sc2 = os * Math.pow(ss / os, morph);
      g.globalCompositeOperation = 'lighter'; glow(x, y - 60 * sc2, lerp(72 * Z, 16, morph), TEAL, 0.4); g.globalCompositeOperation = 'source-over';
      drawDevice(i, x, y, sc2, 1, lerp(3 * Z, 1.3, morph), ease(win(t, T.morph[1] - 0.3, T.morph[1])));
    });
    for (const b of others) { const l = landed(b, t); if (l <= 0) continue; const [sx, sy, ss] = slot(b), pp = pop(b, t);
      g.globalCompositeOperation = 'lighter'; glow(sx, sy - 9, 16 + 22 * pp, TEAL, 0.4 + 0.4 * pp); g.globalCompositeOperation = 'source-over';
      drawDevice(b.kind, sx, sy, ss * lerp(0.4, 1, easeOut(l)) * (1 + 0.15 * pp), l, 1.3, 1); }

    // the lights coming in along the streets: a small warm spark with a short tail, from the edge to the door
    g.globalCompositeOperation = 'lighter';
    for (const s of sparks) {
      const p = (t - s.t0) / (s.ta - s.t0); if (p <= 0 || p >= 1.02) continue;
      const pos = (q) => lerp(s.ex, s.b.cx, clamp(easeOut(q) * 0.3 + q * 0.7)), y = s.b.gy - 5, big = s.first ? 1.6 : 1, fi = clamp(p * 6);
      for (let j = 1; j <= 5; j++) { g.fillStyle = rgba(AMBER, 0.3 * fi * (1 - j / 6)); g.beginPath(); g.arc(pos(Math.max(0, p - j * 0.025)), y, (2.6 - j * 0.3) * big * px * 1.2, 0, 7); g.fill(); }
      const x = pos(Math.min(1, p)); glow(x, y, 15 * big * px, AMBER, 0.5 * fi); g.fillStyle = rgba('#fff3d6', fi); g.beginPath(); g.arc(x, y, 2.6 * big * px, 0, 7); g.fill();
    }
    // a soft ring as each building joins
    for (const b of others) { const rp = win(t, b.tj, b.tj + 0.8); if (rp <= 0 || rp >= 1) continue;
      g.strokeStyle = rgba(INK, 0.35 * (1 - rp)); g.lineWidth = 1.5 * px; g.beginPath(); g.arc(b.cx, b.gy, 12 + rp * 50, Math.PI, 2 * Math.PI); g.stroke(); }
    g.globalCompositeOperation = 'source-over';

    // the copies: the same card, small, dashed teal, flying out from the card to each building as it joins
    g.setLineDash([4 * px, 3 * px]); let flash = 0;
    for (const b of others) {
      const t0 = b.tj + T.copyLead, p = win(t, t0, t0 + T.copyDur), dd = t - t0; if (dd > -0.02 && dd < 0.35) flash = Math.max(flash, 1 - dd / 0.35);
      if (p <= 0 || p >= 1) continue;
      const e = ease(p), tw = b.wins.find((wn) => wn.teal), tx = tw.x + tw.w / 2, ty = tw.y + tw.h / 2;
      const fx = clamp(tx, CARD[0] + 30, CARD[0] + CARD[2] - 30), fy = ty < CC[1] ? CARD[1] : CARD[1] + CARD[3];
      const mx = lerp(fx, tx, 0.5), my = Math.min(fy, ty) - 30 - 0.1 * Math.abs(tx - fx);
      const qx = (1 - e) * (1 - e) * fx + 2 * (1 - e) * e * mx + e * e * tx, qy = (1 - e) * (1 - e) * fy + 2 * (1 - e) * e * my + e * e * ty;
      const cw = lerp(CARD[2] * 0.3, 16, e), ch = lerp(CARD[3] * 0.3, 15, e);
      g.strokeStyle = rgba(TEAL, 0.95); g.lineWidth = 2 * px; g.beginPath(); g.roundRect(qx - cw / 2, qy - ch / 2, cw, ch, 3); g.stroke();
      for (let j = 0; j < 3; j++) { g.fillStyle = rgba(j < 2 ? TEAL : INK, 0.7 * (1 - e)); g.fillRect(qx - cw / 2 + 5, qy - ch / 2 + 5 + j * (ch - 10) / 2.5, (cw - 10) * [0.8, 0.6, 0.4][j], 1.6 * px); }
    }
    g.setLineDash([]);
    // the card: one, never rebuilt, never moving; its outline flashes teal as each copy leaves
    g.globalCompositeOperation = 'lighter'; glow(CC[0], CC[1], 170, TEAL, 0.09 + 0.08 * flash); g.globalCompositeOperation = 'source-over';
    drawCard(CARD[0], CARD[1], CARD[2], CARD[3], Z, 3 * Z, Math.min(1, flash));
    g.restore();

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
