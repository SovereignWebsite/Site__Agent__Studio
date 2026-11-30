// Film 1, beat 8, "The better question" (9 s: about 6 s of picture, then the house end card held 3 s).
// The closing words are ONE constant, CLOSING, below: the on-screen line of the treatment, character for character.
const CLOSING = 'Does this need a model at all?';
// Back to the cover's split (dc-cover-wide), drawn the same: on the left the one huge plain monolith, slate with ink
// edges, calm and unchanged the whole time (large computers are still needed to train models: it does not shrink or
// fade); on the right the one small lit tablet with its frame. From 0.4 s more small devices wake beside it, one by
// one, phones, tablets and laptops, front and back, each lit teal, until the tablet side is many lit devices. From
// 2.4 s the question is read above them. 5.4 to 6 s the picture fades to clean brand navy and the question settles
// into the house end card (as dc-end: the line, "Sovereign Web Studio", the source line and "Voice made by AI", 24 px),
// held still from 6 s to 9 s. No count is shown: the devices are generic, not a figure.
// render(t) is a pure function of t; nothing random. WebGL through the THREE passed in: one full-frame shader draws the
// ground, the monolith, its power line (still, no hum), the tablet with its frame, the other devices and the card's
// navy; a 2D canvas on a second quad carries the type. A lab scene component (see ../harness.js).
// Apache-2.0. By the studio's scene-smith for c.productions-datacentres.
export const meta = {
  id: 'dc1-end-2',
  title: 'The better question',
  beat: 'Beat 8 of film 1. The cover\'s split again: the large calm block stays (training still needs large computers); the one lit tablet has become many lit devices. "Does this need a model at all?", then the house end card.',
  seconds: 9,
  sources: [
    { title: 'Dinis Cruz, "Data centres are the wrong conversation", sections "What local models and open source change" and "What this does not claim"', url: 'https://newsroom.sgit.ai/articles/data-centres-are-the-wrong-conversation.html' },
    { title: 'The film\'s treatment, beat 8: site/productions/data-centres/film1-treatment.md', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/dev/site/productions/data-centres/film1-treatment.md' },
    { title: 'The end-card template (design.c, adopted by the creative director)', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/office/creative-director/end-card-template.md' },
  ],
};

// ---- The picture, in picture units, as dc-cover-wide (1 unit = 1 px at 1280x720). Origin: the picture box's top-left. ----
const PW = 576, GROUND = 262, BACK = GROUND - 58;                                  // BACK: a second, fainter ground behind
const MONO = { x0: -202, y0: -71, x1: 260, y1: GROUND, dx: 28, dy: -19 };
const POWER = { y: 222, x0: -420, w: 9 };
const K = 0.45;
const TAB = { cx: 452, w: 80 * K + 12, h: 100 * K + 18, r: 6 };
TAB.x0 = TAB.cx - TAB.w / 2; TAB.x1 = TAB.cx + TAB.w / 2; TAB.y1 = GROUND; TAB.y0 = GROUND - TAB.h;
const SCR = { x0: TAB.x0 + 6, y0: TAB.y0 + 7, x1: TAB.x1 - 6, y1: TAB.y1 - 11 };
const LIGHT = { x: TAB.cx, y: TAB.y1 - 5.5, r: 2.2 };
// the cover's frame on the tablet, held (drawing units 80 x 100)
const STROKES = [
  [[6, 82], [74, 82]],
  [[14, 82], [14, 56], [34, 38], [54, 56], [54, 82]],
  [[28, 82], [28, 66], [40, 66], [40, 82]],
  [[54, 70], [64, 61], [76, 68]],
  Array.from({ length: 17 }, (_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 16; return [60 + 10 * Math.cos(a), 22 + 10 * Math.sin(a)]; }),
];
const SEGS = []; STROKES.forEach((pts) => { for (let i = 1; i < pts.length; i++) SEGS.push([...pts[i - 1], ...pts[i]]); });

// The other devices, generic: [kind, centre x, row]. Row 0 stands on the ground beside the tablet, row 1 on the fainter
// ground behind, smaller and dimmer. Those past x 576 fall outside the 4:5 and square crops and are extra.
const KINDS = { tablet: [48, 63, 6], phone: [26, 48, 5], laptop: [58, 38, 3] };   // w, h, corner
const DEVS = [
  ['phone', 322, 0], ['laptop', 374, 0], ['phone', 506, 0], ['laptop', 553, 0], ['tablet', 622, 0], ['phone', 682, 0], ['laptop', 738, 0], ['tablet', 806, 0], ['phone', 862, 0],
  ['tablet', 345, 1], ['laptop', 410, 1], ['phone', 492, 1], ['tablet', 540, 1], ['laptop', 602, 1], ['phone', 660, 1], ['tablet', 712, 1], ['laptop', 772, 1], ['phone', 832, 1],
];
const BOXES = DEVS.map(([kind, cx, row]) => {
  const [w0, h0, r0] = KINDS[kind], s = row ? 0.62 : 1, base = row ? BACK : GROUND, w = w0 * s, h = h0 * s, lap = kind === 'laptop';
  const y1 = lap ? base - 5 * s : base, b = [cx - w / 2, y1 - h, cx + w / 2, y1];
  const ins = lap ? 3 * s : kind === 'phone' ? 3 * s : 6 * s;
  const sc = [b[0] + ins, b[1] + ins + (lap ? 0 : 2 * s), b[2] - ins, b[3] - (lap ? ins : ins + 5 * s)];
  return { kind, cx, row, s, body: b, scr: sc, r: r0 * s, d: Math.hypot(cx - TAB.cx, row * 30) };
});
// back row first, so the front row stands over it; they wake nearest the tablet first
const DRAW = BOXES.map((_, i) => i).sort((a, b) => BOXES[b].row - BOXES[a].row);
const WAKE = BOXES.map((_, i) => i).sort((a, b) => BOXES[a].d - BOXES[b].d);

// ---- Timing (s) ----
const T = { wake0: 0.4, step: 0.15, ask: 2.4, card: [5.4, 6.0], rest: 5.9, hold: 6.0 };

// ---- Colours and type ----
const NAVY0 = '#0b1420', NAVY1 = '#12263a', BRAND = '#0f1e3d', INK = '#f4f1e8', AMBER = '#ffc857', SLATE = '#33496a', TEAL = '#5fd0c5';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const LABEL = 'Drawn by code · voice made by AI · sources on the page';
const STUDIO = 'A Sovereign Web Studio film';   // the creative director's ruling, as in film 2 v0.4
const SOURCE = ['Sources: studio.agents.sovereignweb.site/', 'productions/data-centres'];
const DISCLOSE = 'Voice made by AI';

// ---- Layouts (screen px). Landscape: everything that matters above the captions' band (y 530 to 660); the split
// inside x 352 to 928. Portrait: nothing that matters in y 880 to 1100. card: the end card, as dc-end. ----
const LAY = {
  L: { label: { y: 16, size: 24 }, ask: { cx: 640, base: 96, size: 50, lead: 58, maxW: 900 }, pic: { x: 352, y: 270, s: 1 },   // v0.2: 40 px more air between the question and the block
    card: { top: 130, line: 43 } },
  P: { label: { y: 18, size: 26 }, ask: { cx: 360, base: 330, size: 62, lead: 72, maxW: 640 }, pic: { x: 113, y: 558, s: 1 },
    card: { top: 347, line: 43, small: 26, studio: 28 } },   // v0.4: the card's small lines at 26 px in portrait; the studio line at 28 (design.c)
};

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (v) => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };
const lerp = (a, b, k) => a + (b - a) * k;

export async function create({ canvas, THREE, reduced }) {
  try { await Promise.all([document.fonts.load(`700 50px Inter`), document.fonts.load(`400 24px Inter`)]); } catch (e) { /* the fallback sans */ }
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor(NAVY0, 1);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene(), quad = new THREE.PlaneGeometry(2, 2);
  const v3 = (hex) => new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));
  const ND = DRAW.length, NS = SEGS.length;
  const U = { uRes: { value: new THREE.Vector2(1280, 720) }, uO: { value: new THREE.Vector2(352, 246) }, uS: { value: 1 },
    uCard: { value: 0 }, uLight: { value: 0.3 }, uBackOn: { value: 0 },
    uSeg: { value: SEGS.map((a) => new THREE.Vector4(...a)) },
    uDB: { value: DRAW.map((i) => new THREE.Vector4(...BOXES[i].body)) }, uDS: { value: DRAW.map((i) => new THREE.Vector4(...BOXES[i].scr)) },
    uDI: { value: DRAW.map((i) => new THREE.Vector4(BOXES[i].kind === 'laptop' ? 1 : 0, 0, BOXES[i].row, BOXES[i].r)) },
    uNavy0: { value: v3(NAVY0) }, uNavy1: { value: v3(NAVY1) }, uBrand: { value: v3(BRAND) }, uInk: { value: v3(INK) }, uAmber: { value: v3(AMBER) },
    uSlate: { value: v3(SLATE) }, uTeal: { value: v3(TEAL) } };
  const f = (n) => n.toFixed(2);
  const mat = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float;
uniform vec2 uRes, uO; uniform float uS, uCard, uLight, uBackOn;
uniform vec4 uSeg[${NS}], uDB[${ND}], uDS[${ND}], uDI[${ND}];
uniform vec3 uNavy0, uNavy1, uBrand, uInk, uAmber, uSlate, uTeal;
const vec4 MONO = vec4(${f(MONO.x0)}, ${f(MONO.y0)}, ${f(MONO.x1)}, ${f(MONO.y1)});
const vec4 TAB = vec4(${f(TAB.x0)}, ${f(TAB.y0)}, ${f(TAB.x1)}, ${f(TAB.y1)});
const vec4 SCR = vec4(${f(SCR.x0)}, ${f(SCR.y0)}, ${f(SCR.x1)}, ${f(SCR.y1)});
const float GROUND = ${f(GROUND)}, BACK = ${f(BACK)}, K = ${f(K)}; const vec2 DEP = vec2(${f(MONO.dx)}, ${f(MONO.dy)});
float sdBox(vec2 p, vec4 r) { vec2 c = (r.xy + r.zw) * 0.5, h = (r.zw - r.xy) * 0.5, d = abs(p - c) - h; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float sdSeg(vec2 p, vec2 a, vec2 b) { vec2 e = b - a, w = p - a; return length(w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0)); }
float cross2(vec2 a, vec2 b) { return a.x * b.y - a.y * b.x; }
float sdQuad(vec2 p, vec2 a, vec2 b, vec2 c, vec2 d) {
  float u = min(min(sdSeg(p, a, b), sdSeg(p, b, c)), min(sdSeg(p, c, d), sdSeg(p, d, a)));
  float s1 = cross2(b - a, p - a), s2 = cross2(c - b, p - b), s3 = cross2(d - c, p - c), s4 = cross2(a - d, p - d);
  bool inside = (s1 >= 0.0 && s2 >= 0.0 && s3 >= 0.0 && s4 >= 0.0) || (s1 <= 0.0 && s2 <= 0.0 && s3 <= 0.0 && s4 <= 0.0);
  return inside ? -u : u;
}
float sdRBox(vec2 p, vec4 r, float k) { vec2 c = (r.xy + r.zw) * 0.5, h = (r.zw - r.xy) * 0.5 - k, d = abs(p - c) - h; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - k; }
float px(float d) { return d * uS; }
float line(float dpx, float w) { return clamp(w * 0.5 + 0.5 - abs(dpx), 0.0, 1.0); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 fp = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 p = (fp - uO) / uS;
  vec3 col = mix(uNavy0, uNavy1, smoothstep(0.0, 1.0, clamp(fp.y / uRes.y, 0.0, 1.0)));
  float vig = length((fp / uRes - 0.5) * vec2(1.0, 0.8)); col *= 1.0 - 0.25 * smoothstep(0.35, 0.85, vig);

  // the ground, as the cover's, running on under the devices; a fainter one behind for the back row
  float gx = 1.0 - smoothstep(250.0, 330.0, abs(p.x - ${f(PW / 2)})) * (1.0 - step(${f(PW / 2)}, p.x));
  gx *= 1.0 - smoothstep(880.0, 960.0, p.x);
  col = mix(col, uInk, 0.16 * gx * line(px(p.y - GROUND), 1.0));
  float bx = smoothstep(296.0, 330.0, p.x) * (1.0 - smoothstep(860.0, 940.0, p.x)) * uBackOn;
  col = mix(col, uInk, 0.08 * bx * line(px(p.y - BACK), 1.0));

  // the light of the devices: soft teal halos and pools on the ground
  float dt = sdRBox(p, TAB, ${f(TAB.r)}), L = 0.75 + 0.5 * uLight;
  col += uTeal * L * (0.20 * exp(-max(px(dt), 0.0) / (16.0 * uS)) + 0.07 * exp(-max(px(dt), 0.0) / (60.0 * uS)));
  vec2 pq = (p - vec2(${f(TAB.cx)}, GROUND + 2.0)) / vec2(70.0, 7.0);
  col += uTeal * L * 0.20 * exp(-dot(pq, pq)) * step(GROUND, p.y);
  for (int i = 0; i < ${ND}; i++) {
    vec4 b = uDB[i], inf = uDI[i]; float on = inf.y; if (on <= 0.001) continue;
    float dim = inf.z > 0.5 ? 0.6 : 1.0, dd = max(px(sdRBox(p, b, inf.w)), 0.0);
    col += uTeal * on * dim * (0.16 * exp(-dd / (12.0 * uS)) + 0.05 * exp(-dd / (45.0 * uS)));
    vec2 pp = (p - vec2((b.x + b.z) * 0.5, (inf.z > 0.5 ? BACK : GROUND) + 2.0)) / vec2((b.z - b.x) * 1.2, 6.0);
    col += uTeal * on * dim * 0.14 * exp(-dot(pp, pp)) * step(inf.z > 0.5 ? BACK : GROUND, p.y);
  }

  // the monolith's weight
  float dm = sdBox(p, MONO);
  float dAll = min(dm, sdQuad(p, MONO.xy, MONO.xy + DEP, MONO.zw + DEP, vec2(MONO.x, MONO.w)));
  col *= 1.0 - 0.28 * exp(-max(px(dAll), 0.0) / (26.0 * uS)) * step(0.0, dAll);
  // the power line, still: no hum now
  float py = abs(p.y - ${f(POWER.y)});
  float inLine = step(p.x, MONO.x) * smoothstep(${f(POWER.x0)}, ${f(POWER.x0 + 150)}, p.x);
  col += uAmber * inLine * 0.08 * exp(-px(py) / (7.0 * uS));
  col = mix(col, uAmber * 0.58, inLine * clamp(${f(POWER.w / 2)} * uS + 0.5 - px(py), 0.0, 1.0));
  // the monolith itself, exactly as the cover's: calm, unchanged
  float dTop = sdQuad(p, MONO.xy, MONO.xy + DEP, vec2(MONO.z, MONO.y) + DEP, vec2(MONO.z, MONO.y));
  float dSide = sdQuad(p, vec2(MONO.z, MONO.y), vec2(MONO.z, MONO.y) + DEP, MONO.zw + DEP, MONO.zw);
  if (dSide < 0.0) col = mix(uSlate * 0.80, uSlate * 0.62, (p.y - MONO.y) / (MONO.w - MONO.y));
  if (dTop < 0.0) col = uSlate * 1.45;
  if (dm < 0.0) { float yy = (p.y - MONO.y) / (MONO.w - MONO.y); col = mix(uSlate * 1.14, uSlate * 0.90, yy); }
  float edge = min(abs(dm), min(abs(dTop), abs(dSide)));
  col = mix(col, uInk, 0.82 * line(px(edge), 2.0));

  // the other devices: a dark body, an ink outline, a screen dark until it wakes, then lit teal; laptops on a base
  for (int i = 0; i < ${ND}; i++) {
    vec4 b = uDB[i], sc = uDS[i], inf = uDI[i]; if (inf.y <= 0.001) continue; vec3 before = col;
    float on = inf.y, dim = inf.z > 0.5 ? 0.62 : 1.0, db = sdRBox(p, b, inf.w), ds = sdBox(p, sc);
    if (db < 0.0) col = mix(uNavy0, uNavy1, 0.5);
    if (ds < 0.0) { float sy = (p.y - sc.y) / max(1.0, sc.w - sc.y);
      vec3 lit = uTeal * mix(0.78, 0.58, sy) * dim + vec3(0.08) * on;
      lit = mix(mix(uNavy0, uNavy1, 0.8), lit, smoothstep(0.3, 1.0, on));
      col = lit; }
    col = mix(col, uInk, 0.45 * on * line(px(ds), 1.0));
    col = mix(col, uInk, dim * 0.9 * line(px(db), inf.z > 0.5 ? 2.0 : 2.5));
    if (inf.x > 0.5) { float bw = (b.z - b.x) * 0.16; float dk = sdSeg(p, vec2(b.x - bw, b.w + 3.0 * (inf.z > 0.5 ? 0.7 : 1.0)), vec2(b.z + bw, b.w + 3.0 * (inf.z > 0.5 ? 0.7 : 1.0)));
      col = mix(col, uInk, dim * 0.9 * line(px(dk), inf.z > 0.5 ? 3.0 : 4.0)); }
    col = mix(before, col, clamp(on * 2.5, 0.0, 1.0));             // each device appears as it wakes: frame 0 is the cover
  }

  // the tablet, as the cover's, its frame held
  if (dt < 0.0) col = mix(uNavy0, uNavy1, 0.5);
  float ds = sdBox(p, SCR);
  if (ds < 0.0) {
    vec2 sp = (p - SCR.xy) / K; float sy = sp.y / (SCR.w - SCR.y);
    col = uTeal * mix(0.78, 0.58, sy) * (0.88 + 0.12 * L) + vec3(0.12) * exp(-length(sp - vec2(40.0, 34.0)) / 30.0);
    float d = 1e5; for (int i = 0; i < ${NS}; i++) d = min(d, sdSeg(sp, uSeg[i].xy, uSeg[i].zw));
    col = mix(col, uNavy0, 0.92 * line(px(d * K), 1.8 * uS));
  }
  col = mix(col, uInk, 0.55 * line(px(ds), 1.0));
  col = mix(col, uInk, line(px(dt), 3.0));
  float dl = length(p - vec2(${f(LIGHT.x)}, ${f(LIGHT.y)})) - ${f(LIGHT.r)};
  col += uTeal * (0.25 + 0.55 * uLight) * exp(-max(px(dl), 0.0) / (3.5 * uS));
  col = mix(col, mix(uTeal, vec3(0.85, 1.0, 0.97), 0.25 + 0.5 * uLight), clamp(0.5 - px(dl), 0.0, 1.0));

  col += (hash(fp) - 0.5) / 255.0;
  gl_FragColor = vec4(mix(col, uBrand, uCard), 1.0);                // the picture fades to clean brand navy for the card
}` });
  const bg = new THREE.Mesh(quad, mat); bg.frustumCulled = false; bg.renderOrder = 0; scene.add(bg);

  const hud = document.createElement('canvas'), g = hud.getContext('2d'), tex = new THREE.CanvasTexture(hud);
  tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const hudMat = new THREE.ShaderMaterial({ uniforms: { map: { value: tex } }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = texture2D(map, vUv); }' });
  const hudMesh = new THREE.Mesh(quad, hudMat); hudMesh.frustumCulled = false; hudMesh.renderOrder = 1; scene.add(hudMesh);

  const wrap = (text, maxW) => { const out = []; let cur = '';
    for (const wd of text.split(' ')) { const s = cur ? `${cur} ${wd}` : wd; if (cur && g.measureText(s).width > maxW) { out.push(cur); cur = wd; } else cur = s; }
    if (cur) out.push(cur); return out; };

  let size = '';
  const boxes = {};
  function drawHud(t, w, h, L) {
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.letterSpacing = '0px'; g.globalAlpha = 1;
    // the label line, as the other dc1 scenes
    g.font = `400 ${L.label.size}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = 'rgba(244,241,232,0.7)';
    g.fillText(LABEL, w / 2, L.label.y + L.label.size * 0.8);
    // the question, above the split; then it settles into the card's line, one line, 43 px, white
    const A = L.ask, C = L.card, ka = smooth((t - T.ask) / 0.6), kc = smooth((t - T.card[0]) / (T.card[1] - T.card[0]));
    if (ka > 0) {
      const fs = lerp(A.size, C.line, kc); g.font = `700 ${fs}px ${FONT}`;
      const ls = kc > 0.5 ? [CLOSING] : wrap(CLOSING, A.maxW), lead = lerp(A.lead, C.line * 1.2, kc);
      const y0 = lerp(A.base, C.top + C.line, kc) + 16 * (1 - ka), cx = lerp(A.cx, w / 2, kc);
      g.fillStyle = kc > 0.5 ? '#ffffff' : INK; g.globalAlpha = ka;
      ls.forEach((s, i) => g.fillText(s, cx, y0 + i * lead));
      boxes.ask = { top: y0 - fs * 0.75, bottom: y0 + (ls.length - 1) * lead + fs * 0.25, lines: ls.length, size: fs,
        x0: cx - Math.max(...ls.map((s) => g.measureText(s).width)) / 2, x1: cx + Math.max(...ls.map((s) => g.measureText(s).width)) / 2 };
    }
    // the rest of the house end card, as dc-end, each part fading in its turn, then held still
    const r = clamp((t - T.rest) / 0.3, 0, 1);
    if (r > 0) {
      const st = C.studio || 27; let y = C.top + C.line + C.line * 1.2 + 80 + st;
      g.globalAlpha = smooth(r * 3); g.font = `400 ${st}px ${FONT}`; g.fillStyle = '#ffffff'; g.fillText(STUDIO, w / 2, y);
      const sz = C.small || 24; y += 43 + sz; g.font = `400 ${sz}px ${FONT}`; g.fillStyle = 'rgba(255,255,255,0.75)'; g.globalAlpha = smooth(r * 3 - 0.8);
      for (const s of SOURCE) { g.fillText(s, w / 2, y); y += sz * 1.3; }
      y += 11 - sz * 0.3; g.globalAlpha = smooth(r * 3 - 1.4); g.fillText(DISCLOSE, w / 2, y);
      boxes.card = { top: C.top, bottom: y + 6 };
    }
    g.globalAlpha = 1; tex.needsUpdate = true;
  }

  function render(time, w, h) {
    const t = reduced ? meta.seconds : clamp(time, 0, meta.seconds), L = h > w ? LAY.P : LAY.L;
    if (`${w}x${h}` !== size) { size = `${w}x${h}`; renderer.setSize(w, h, false); hud.width = w; hud.height = h; tex.dispose(); /* a new size needs new texture storage: three keeps the first size otherwise, and the switch of orientation would stretch the old picture */ }
    U.uRes.value.set(w, h); U.uO.value.set(L.pic.x, L.pic.y); U.uS.value = L.pic.s;
    // each device wakes in turn, a small flare as it lights; the tablet's own light pulses once as each one does
    let flare = 0;
    WAKE.forEach((bi, k) => { const t0 = T.wake0 + k * T.step, on = smooth((t - t0) / 0.25), di = DRAW.indexOf(bi);
      U.uDI.value[di].y = on; if (t > t0) flare = Math.max(flare, Math.exp(-(t - t0) / 0.3) * 0.6); });
    U.uBackOn.value = smooth((t - T.wake0) / 0.8);
    U.uLight.value = 0.3 + flare * (1 - smooth((t - T.card[0]) / 0.3));
    U.uCard.value = smooth((t - T.card[0]) / (T.card[1] - T.card[0]));
    drawHud(t, w, h, L);
    boxes.picture = { monoTop: L.pic.y + (MONO.y0 + MONO.dy) * L.pic.s, ground: L.pic.y + GROUND * L.pic.s, devices: BOXES.length + 1 };
    renderer.render(scene, camera);
  }
  return { render, get boxes() { return boxes; }, dispose() { quad.dispose(); mat.dispose(); hudMat.dispose(); tex.dispose(); renderer.dispose(); } };
}
