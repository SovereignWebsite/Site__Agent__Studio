// Beat 1 of the data-centres film 1, "The assumption", 10 s. It picks up from the cover (dc-cover-wide): the same huge,
// calm slate monolith with its power line, the same small lit tablet, the headline gone. 0 to 2.3 s: the camera pulls
// back and lifts, the power line hums harder ("more power"). 1.8 to 2.9 s: the face fills from the floor up, a level
// from zero; only when it is full does "≈ 415 TWh (2024)" appear, set straight on the face in ink (no plate, and no
// interim numbers: v0.2, the audience panel and the creative director). 3.1 to 4.8 s: a faint dashed outline draws in
// beside and above it, the size the IEA's 2030 base case would need. 5.0 to 7.0 s: the block grows into that outline BY
// AREA (945/415 = 2.28 times the area, about 1.51 times each side; asserted below), its corner fixed on the floor; the
// 2024 block stays drawn inside as an ink outline with its reading. On landing "≈ 945 TWh (2030, base case)" appears on
// the outer block's face. End state, 7 to 9 s: two nested areas, two readings, the tiny tablet still lit beside them.
// Only the two settled figures are ever shown. Ink and slate throughout, never coral.
// Landscape keeps y 530 to 660 free of words (after the pull-back); portrait keeps y 880 to 1100 free.
// render(t) is a pure function of t. WebGL through the THREE passed in: one full-frame shader draws the ground, the
// monolith, the outlines, the power line and the tablet as distance fields; a 2D canvas on a second quad carries the
// type, as in dc-cover-wide. A lab scene component (see ../harness.js). Apache-2.0. By the studio's scene-smith for
// c.productions-datacentres.
export const meta = {
  id: 'dc1-demand-2',
  title: 'The assumption: about 415 TWh, maybe about 945',
  beat: 'Beat 1 of film 1. The race assumes AI\'s answer is more power. All data centres used about 415 TWh in 2024, about 1.5% of the world\'s electricity, and could reach about 945 TWh by 2030 (IEA base case, as reported). The block grows by area, 2.28 times, from the same corner.',
  seconds: 9,
  sources: [
    { title: 'IEA, Energy and AI (2025): data centres about 415 TWh in 2024, about 945 TWh by 2030 in the base case (figures as reported in the article)', url: 'https://www.iea.org/reports/energy-and-ai' },
    { title: 'Dinis Cruz, "Data centres are the wrong conversation"', url: 'https://newsroom.sgit.ai/articles/data-centres-are-the-wrong-conversation.html' },
  ],
};

// ---- The numbers, and design.c's rule: grow by area, not height ----
const TWH_2024 = 415, TWH_2030 = 945;
const AREA = TWH_2030 / TWH_2024, SIDE = Math.sqrt(AREA);                       // 2.277 times the area, 1.509 each side
if (Math.abs(AREA - 2.28) > 0.005 || Math.abs(SIDE - 1.51) > 0.005) throw new Error(`area rule broken: ${AREA}, ${SIDE}`);
const sideAt = (twh) => Math.sqrt(twh / TWH_2024);                             // the block's side scale for a reading

// ---- Timing ----
const PULL = [0.2, 1.8], COUNT = [1.8, 2.9], DASH = [3.1, 4.8], GROW = [5.0, 7.0], LAND = 7.0;

// ---- Colours and type (the house look, as the cover) ----
const NAVY0 = '#0b1420', NAVY1 = '#12263a', INK = '#f4f1e8', AMBER = '#ffc857', SLATE = '#33496a', TEAL = '#5fd0c5';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const LABEL = 'Drawn by code · voice made by AI · sources on the page';
const FLOOR = 'all data centres, worldwide', SOURCE = 'IEA, Energy and AI (2025), as reported';
const Y24 = '(2024)', Y30 = '(2030, base case)';
const reading = (n) => `≈ ${n} TWh`;                                            // with Y24 / Y30: "≈ 415 TWh (2024)", "≈ 945 TWh (2030, base case)"

// ---- Layouts, in screen px. start: the cover's block (face x0, top, x1, floor); end: the 2024 block after the pull-back,
// whose corner (x0, floor) stays fixed while it grows. Tablets: centre x, floor, scale against the cover's.
const LAY = {
  L: { start: { x0: 150, top: 227, x1: 612, g: 560, tab: [804, 560, 1] }, end: { x0: 352, w: 360, h: 268, g: 500, tab: [1010, 500, 0.8] },
    label: { y: 18, size: 24, maxW: 1200 }, source: { y: 672 }, floorGap: 8, meter: 64, year: 28 },
  // portrait (v0.4): starts from the portrait cover's block (its picture at x 100); the grown block and the small tablet
  // end left of x 630 (platform buttons); the source line under the floor caption, above the words band (y 900 on)
  P: { start: { x0: -102, top: 487, x1: 360, g: 820, tab: [552, 820, 1] }, end: { x0: 10, w: 360, h: 276, g: 820, tab: [614, 820, 0.7] },
    label: { y: 40, size: 26, maxW: 680 }, source: { y: 862, x: 10 }, floorGap: 8, floor: 26, meter: 64, year: 28 },
};
// the drawn areas must keep the ratio too, in both layouts
for (const k in LAY) { const e = LAY[k].end, r = (e.w * SIDE) * (e.h * SIDE) / (e.w * e.h); if (Math.abs(r - AREA) > 1e-9) throw new Error('drawn area ratio'); }

// the tablet's frame, as on the cover (drawing units 80 x 100): ground, house, door, hill, sun
const STROKES = [
  [[6, 82], [74, 82]], [[14, 82], [14, 56], [34, 38], [54, 56], [54, 82]], [[28, 82], [28, 66], [40, 66], [40, 82]],
  [[54, 70], [64, 61], [76, 68]],
  Array.from({ length: 13 }, (_, i) => { const a = i * 2 * Math.PI / 12; return [60 + 10 * Math.cos(a), 22 + 10 * Math.sin(a)]; }),
];
const SEGS = []; STROKES.forEach((pts) => { for (let i = 1; i < pts.length; i++) SEGS.push([...pts[i - 1], ...pts[i]]); });

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (v) => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };
const ease = (v) => { v = clamp(v, 0, 1); return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; };
const lerp = (a, b, k) => a + (b - a) * k;

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor(NAVY0, 1);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene(), quad = new THREE.PlaneGeometry(2, 2);
  const v3 = (hex) => new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));
  const V4 = () => ({ value: new THREE.Vector4() });
  const U = { uRes: { value: new THREE.Vector2(1280, 720) }, uT: { value: 0 }, uHum: { value: 0 },
    uM: V4(), uOld: V4(), uTgt: V4(), uTab: V4(), uLevel: { value: 1e4 }, uOldA: { value: 0 }, uDash: { value: new THREE.Vector2() },
    uPow: { value: 0 }, uPulse: { value: 0 }, uSegs: { value: SEGS.map((s) => new THREE.Vector4(...s)) },
    uNavy0: { value: v3(NAVY0) }, uNavy1: { value: v3(NAVY1) }, uInk: { value: v3(INK) }, uAmber: { value: v3(AMBER) },
    uSlate: { value: v3(SLATE) }, uTeal: { value: v3(TEAL) } };
  const N = SEGS.length;
  const mat = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float;
uniform vec2 uRes, uDash; uniform float uT, uHum, uLevel, uOldA, uPow, uPulse; uniform vec4 uM, uOld, uTgt, uTab, uSegs[${N}];
uniform vec3 uNavy0, uNavy1, uInk, uAmber, uSlate, uTeal;
float sdBox(vec2 p, vec4 r) { vec2 c = (r.xy + r.zw) * 0.5, h = (r.zw - r.xy) * 0.5, d = abs(p - c) - h; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float sdRBox(vec2 p, vec4 r, float k) { vec2 c = (r.xy + r.zw) * 0.5, h = (r.zw - r.xy) * 0.5 - k, d = abs(p - c) - h; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - k; }
float sdSeg(vec2 p, vec2 a, vec2 b) { vec2 e = b - a, w = p - a; return length(w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0)); }
float cr(vec2 a, vec2 b) { return a.x * b.y - a.y * b.x; }
float sdQuad(vec2 p, vec2 a, vec2 b, vec2 c, vec2 d) {
  float u = min(min(sdSeg(p, a, b), sdSeg(p, b, c)), min(sdSeg(p, c, d), sdSeg(p, d, a)));
  float s1 = cr(b - a, p - a), s2 = cr(c - b, p - b), s3 = cr(d - c, p - c), s4 = cr(a - d, p - d);
  bool inside = (s1 >= 0.0 && s2 >= 0.0 && s3 >= 0.0 && s4 >= 0.0) || (s1 <= 0.0 && s2 <= 0.0 && s3 <= 0.0 && s4 <= 0.0);
  return inside ? -u : u;
}
float line(float d, float w) { return clamp(w * 0.5 + 0.5 - abs(d), 0.0, 1.0); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec3 col = mix(uNavy0, uNavy1, smoothstep(0.0, 1.0, clamp(p.y / uRes.y, 0.0, 1.0)));
  float vig = length((p / uRes - 0.5) * vec2(1.0, 0.8)); col *= 1.0 - 0.25 * smoothstep(0.35, 0.85, vig);
  float G = uM.w, W = uM.z - uM.x;
  vec2 DEP = vec2(0.06, -0.041) * W;

  // the floor: a faint ink line
  float gx = 1.0 - smoothstep(0.42, 0.5, abs(p.x / uRes.x - 0.5));
  col = mix(col, uInk, 0.16 * gx * line(p.y - G, 1.0));

  // the tablet's light, as on the cover
  float ts = uTab.z; vec4 TAB = vec4(uTab.x - 24.0 * ts, uTab.y - 63.0 * ts, uTab.x + 24.0 * ts, uTab.y);
  float dt = sdRBox(p, TAB, 6.0 * ts), L = 0.8 + 0.4 * uTab.w;
  col += uTeal * L * (0.20 * exp(-max(dt, 0.0) / (16.0 * ts)) + 0.07 * exp(-max(dt, 0.0) / (60.0 * ts)));
  vec2 pq = (p - vec2(uTab.x, uTab.y + 2.0)) / vec2(70.0 * ts, 7.0);
  col += uTeal * L * 0.20 * exp(-dot(pq, pq)) * step(uTab.y, p.y);

  // the monolith's weight: a soft shade around it
  float dm = sdBox(p, uM);
  float dTop = sdQuad(p, uM.xy, uM.xy + DEP, uM.zy + DEP, uM.zy);
  float dSide = sdQuad(p, uM.zy, uM.zy + DEP, uM.zw + DEP, uM.zw);
  float dAll = min(dm, min(dTop, dSide));
  col *= 1.0 - 0.28 * exp(-max(dAll, 0.0) / 26.0) * step(0.0, dAll);

  // the power line: one thick line into the block's left face, fading in from the left; its hum is "more power"
  float py = abs(p.y - uPow);
  float inLine = step(p.x, uM.x) * smoothstep(uM.x - 420.0, uM.x - 270.0, p.x);
  float hum = 1.0 + uHum * 0.6 * pow(0.5 + 0.5 * sin(p.x * 0.07 - uT * (6.0 + 3.0 * uHum)), 3.0) - uHum * 0.08;
  col += uAmber * inLine * 0.09 * exp(-py / 7.0) * hum;
  col = mix(col, uAmber * 0.62 * hum, inLine * clamp(4.5 + 0.5 - py, 0.0, 1.0));

  // the dashed outline of the 2030 base case: up the left face, across the top, down to the floor
  if (uDash.y > 0.0) {
    vec2 a = vec2(uTgt.x, uOld.y), b = uTgt.xy, c = uTgt.zy, d = uTgt.zw;
    float l1 = a.y - b.y, l2 = c.x - b.x, l3 = d.y - c.y, Lt = l1 + l2 + l3;
    float d1 = sdSeg(p, a, b), d2 = sdSeg(p, b, c), d3 = sdSeg(p, c, d);
    float s = d1 < d2 ? (d1 < d3 ? (a.y - clamp(p.y, b.y, a.y)) : l1 + l2 + clamp(p.y - c.y, 0.0, l3))
                      : (d2 < d3 ? l1 + clamp(p.x - b.x, 0.0, l2) : l1 + l2 + clamp(p.y - c.y, 0.0, l3));
    float dd = min(d1, min(d2, d3));
    float on = step(s, uDash.x * Lt) * step(0.42, fract(s / 14.0));
    col = mix(col, uInk, uDash.y * 0.7 * on * line(dd, 2.0));
    // the pen's tip while it draws
    float k = uDash.x * Lt; vec2 tp = k < l1 ? a + (b - a) * (k / max(l1, 1.0)) : (k < l1 + l2 ? b + (c - b) * ((k - l1) / l2) : c + (d - c) * ((k - l1 - l2) / max(l3, 1.0)));
    col += uInk * uDash.y * step(uDash.x, 0.999) * 0.8 * exp(-length(p - tp) / 3.0);
  }

  // the monolith: slate face (filled from the floor up to the level), darker side, lighter top, 2 px ink edges
  if (dSide < 0.0) col = mix(uSlate * 0.80, uSlate * 0.62, (p.y - uM.y) / max(G - uM.y, 1.0));
  if (dTop < 0.0) col = uSlate * 1.45;
  if (dm < 0.0) {
    float yy = (p.y - uM.y) / max(G - uM.y, 1.0);
    vec3 dim = mix(uSlate * 1.14, uSlate * 0.90, yy), full = mix(uSlate * 1.62, uSlate * 1.30, yy);
    col = mix(dim, full, smoothstep(uLevel - 0.8, uLevel + 0.8, p.y));
    col = mix(col, uInk, 0.8 * line(p.y - uLevel, 2.0) * step(uM.y + 3.0, uLevel));
    // the 2024 block, kept inside as its own darker area
    float dO = sdBox(p, uOld);
    if (dO < 0.0) col = mix(col, col * 0.86, uOldA); else col += uInk * 0.06 * uPulse;
    col = mix(col, uInk, uOldA * 0.75 * line(dO, 2.0) * step(p.y, uOld.w - 1.5) * step(uOld.x + 1.5, p.x));
  }
  float edge = min(abs(dm), min(abs(dTop), abs(dSide)));
  col = mix(col, uInk, 0.82 * line(edge, 2.0));
  col += uInk * 0.22 * uPulse * exp(-max(edge, 0.0) / 6.0) * step(0.0, dAll);

  // the tablet: dark body, 3 px ink outline, teal screen with the cover's frame, its small light
  if (dt < 0.0) col = mix(uNavy0, uNavy1, 0.5);
  vec4 SCR = vec4(TAB.x + 6.0 * ts, TAB.y + 7.0 * ts, TAB.z - 6.0 * ts, TAB.w - 11.0 * ts);
  float ds = sdBox(p, SCR), K = (SCR.z - SCR.x) / 80.0;
  if (ds < 0.0) {
    vec2 sp = (p - SCR.xy) / K;
    col = uTeal * mix(0.78, 0.58, sp.y / 100.0) * (0.88 + 0.12 * L);
    float d = 1e5;
    for (int i = 0; i < ${N}; i++) d = min(d, sdSeg(sp, uSegs[i].xy, uSegs[i].zw));
    col = mix(col, uNavy0, 0.92 * line(d * K, 1.6));
  }
  col = mix(col, uInk, 0.55 * line(ds, 1.0));
  col = mix(col, uInk, line(dt, 3.0 * min(1.0, ts + 0.2)));
  float dl = length(p - vec2(uTab.x, uTab.y - 5.5 * ts)) - 2.2 * ts;
  col += uTeal * (0.3 + 0.5 * uTab.w) * exp(-max(dl, 0.0) / 3.5);
  col = mix(col, mix(uTeal, vec3(0.85, 1.0, 0.97), 0.3), clamp(0.5 - dl, 0.0, 1.0));

  col += (hash(p) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}` });
  const bg = new THREE.Mesh(quad, mat); bg.frustumCulled = false; bg.renderOrder = 0; scene.add(bg);

  const hud = document.createElement('canvas'), g = hud.getContext('2d'), tex = new THREE.CanvasTexture(hud);
  tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.generateMipmaps = false;
  const hudMat = new THREE.ShaderMaterial({ uniforms: { map: { value: tex } }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = texture2D(map, vUv); }' });
  const hudMesh = new THREE.Mesh(quad, hudMat); hudMesh.frustumCulled = false; hudMesh.renderOrder = 1; scene.add(hudMesh);
  try { await Promise.all([document.fonts.load('700 60px Inter'), document.fonts.load('400 24px Inter')]); } catch (e) { /* the fallback sans */ }

  const ink = (a) => `rgba(244,241,232,${a.toFixed(3)})`;
  // a reading set straight on a block's face, in ink, no plate: the figure in Bold at about 64 px, the year under it.
  // Only the settled figures (415 and 945) are ever drawn.
  function reading2(x, y, num, year, a, Lt) {
    if (a <= 0.001) return;
    g.save(); g.globalAlpha = a; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fontVariantNumeric = 'tabular-nums';
    g.shadowColor = 'rgba(11,20,32,0.55)'; g.shadowBlur = 6;
    g.font = `700 ${Lt.meter}px ${FONT}`; g.fillStyle = INK; g.fillText(reading(num), x, y + Lt.meter * 0.78);
    g.font = `500 ${Lt.year}px ${FONT}`; g.fillStyle = ink(0.92); g.fillText(year, x + 3, y + Lt.meter * 0.78 + 10 + Lt.year * 0.9);
    g.restore();
  }

  let size = '';
  function render(time, w, h) {
    const t = reduced ? meta.seconds : clamp(time, 0, meta.seconds), Lt = h > w ? LAY.P : LAY.L;
    if (`${w}x${h}` !== size) { size = `${w}x${h}`; renderer.setSize(w, h, false); hud.width = w; hud.height = h; tex.dispose(); /* a new size needs new texture storage: three keeps the first size otherwise, and the switch of orientation would stretch the old picture */ }
    const S = Lt.start, E = Lt.end, kp = ease((t - PULL[0]) / (PULL[1] - PULL[0]));
    // the level fills to the 2024 block, then the block grows from 415 to 945 by area; the side follows sqrt(value)
    const kc = ease((t - COUNT[0]) / (COUNT[1] - COUNT[0])), kg = ease((t - GROW[0]) / (GROW[1] - GROW[0]));
    const twh = TWH_2024 + (TWH_2030 - TWH_2024) * kg, sc = sideAt(twh);
    // the block: the cover's, pulled back to the 2024 size, then grown from its floor corner
    const g0 = lerp(S.g, E.g, kp), x0 = lerp(S.x0, E.x0, kp), w0 = lerp(S.x1 - S.x0, E.w, kp), h0 = lerp(S.g - S.top, E.h, kp);
    const bw = w0 * sc, bh = h0 * sc;
    U.uRes.value.set(w, h); U.uT.value = t;
    U.uM.value.set(x0, g0 - bh, x0 + bw, g0);
    U.uOld.value.set(x0, g0 - h0, x0 + w0, g0); U.uOldA.value = smooth((t - GROW[0] - 0.1) / 0.5);
    U.uTgt.value.set(E.x0, E.g - E.h * SIDE, E.x0 + E.w * SIDE, E.g);
    U.uDash.value.set(ease((t - DASH[0]) / (DASH[1] - DASH[0])), smooth((t - DASH[0]) / 0.2) * (1 - smooth((t - GROW[1] + 0.1) / 0.4)));
    U.uLevel.value = t < COUNT[0] ? 1e4 : (t < GROW[0] ? g0 - h0 * kc : g0 - bh - 10);
    U.uPow.value = g0 - 0.12 * h0; U.uPulse.value = t > LAND ? Math.exp(-(t - LAND) / 0.35) * smooth((t - LAND) / 0.08) : 0;
    U.uHum.value = 0.35 + 0.65 * smooth((t - 0.3) / 1.6) * (1 - 0.5 * smooth((t - 2.6) / 0.8)) + 0.4 * Math.sin(Math.PI * clamp((t - GROW[0]) / (GROW[1] - GROW[0]), 0, 1));
    const tb = [0, 1, 2].map((i) => lerp(S.tab[i], E.tab[i], kp));
    U.uTab.value.set(tb[0], tb[1], tb[2], 0.5 + 0.5 * Math.sin(t * 2.1) ** 2);

    // ---- the type ----
    g.clearRect(0, 0, w, h); g.fontVariantNumeric = 'normal';
    g.font = `400 ${Lt.label.size}px ${FONT}`; g.fillStyle = ink(0.7); g.textAlign = 'center'; g.textBaseline = 'top'; g.fillText(LABEL, w / 2, Lt.label.y);
    // the floor caption, as on the cover, once the floor has settled; the source line
    const fa = smooth((t - 1.7) / 0.5);
    g.textAlign = 'left'; g.font = `400 ${Lt.floor || 24}px ${FONT}`; g.fillStyle = ink(0.85 * fa); g.fillText(FLOOR, x0, g0 + Lt.floorGap);
    g.textAlign = Lt.source.x != null ? 'left' : 'center'; g.fillStyle = ink(0.75 * smooth((t - 2.8) / 0.5)); g.fillText(SOURCE, Lt.source.x != null ? Lt.source.x : w / 2, Lt.source.y);
    // the 2024 reading: appears once the face is full, stays with the 2024 block
    const mx = x0 + 20, inA = smooth((t - COUNT[1]) / 0.3);
    reading2(mx, g0 - h0 + 18 - 8 * (1 - inA), TWH_2024, Y24, inA, Lt);
    // the 2030 reading: appears on the outer face once the block has landed
    const inB = smooth((t - LAND) / 0.35);
    reading2(mx, g0 - bh + 18 - 8 * (1 - inB), TWH_2030, Y30, inB, Lt);
    tex.needsUpdate = true;
    renderer.render(scene, camera);
  }
  return { render, dispose() { quad.dispose(); mat.dispose(); hudMat.dispose(); tex.dispose(); renderer.dispose(); } };
}
