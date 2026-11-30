// The cover and hook of the data-centres film 1, "Data centres are the wrong conversation" (beat 0, 6 s). Frame 0 is the
// cover and is held unchanged to 0.5 s. The two-ways split: on the left one huge plain monolith (slate, ink outline,
// dim and calm), too big to fit, running off the left of the 4:5 and square crops, with one thick power line into its
// left face, and one sourced figure as a caption on the floor under it (all data centres, worldwide); on the right one tiny generic tablet, lit teal,
// drawing a small frame, named "the computers we already have". The contrast is the argument. Headline: "The answer isn't a bigger data centre.", "bigger" in amber.
// From 0.5 s the tablet wipes its screen and draws the frame again, stroke by stroke, its light pulsing as each stroke
// lands; the power line hums faintly the whole time. By 6 s the frame is back to its cover, except the floor caption:
// in a film the hook's spoken captions sit where the floor caption is, so from 0.5 s (frame 0 and its hold unchanged)
// the floor caption fades out, gone by 0.75 s, before the voice starts (film 1 v0.2; the lead's note 1).
// render(t) is a pure function of t. WebGL through the THREE passed in: one full-frame shader draws the ground, the
// monolith, the power line, the tablet and its strokes (as distance fields, so they stay sharp at any size); a 2D canvas
// on a second quad carries the type, as in dc-cover. A lab scene component (see ../harness.js).
// Apache-2.0. By the studio's scene-smith for c.productions-datacentres.
export const meta = {
  id: 'dc-cover-wide-2',
  title: 'Cover: the answer isn\'t a bigger data centre',
  beat: 'Beat 0 of film 1, the cover and hook. One large, calm data-centre block with its power line, against one small lit tablet drawing a frame: the same job, done on a device we already have.',
  seconds: 6,
  sources: [
    { title: 'Dinis Cruz, "Data centres are the wrong conversation"', url: 'https://newsroom.sgit.ai/articles/data-centres-are-the-wrong-conversation.html' },
    { title: 'IEA, Energy and AI (2025): all data centres worldwide, about 415 TWh in 2024, as reported in the article', url: 'https://www.iea.org/reports/energy-and-ai' },
    { title: 'The film\'s treatment: site/productions/data-centres/film1-treatment.md', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/dev/site/productions/data-centres/film1-treatment.md' },
  ],
};

// ---- The picture, in picture units (1 unit = 1 px at 1280x720). Origin: the picture box's top-left; 576 wide. ----
const PW = 576, GROUND = 262;
const MONO = { x0: -202, y0: -71, x1: 260, y1: GROUND, dx: 28, dy: -19 };       // a 462 x 333 face, 28 deep: too big to fit
const POWER = { y: 222, x0: -420, w: 9 };                                         // one thick line into its left face
const K = 0.45;                                                                   // the screen's scale against its 80 x 100 drawing
const TAB = { cx: 452, w: 80 * K + 12, h: 100 * K + 18, r: 6 };                   // the one small tablet, standing
TAB.x0 = TAB.cx - TAB.w / 2; TAB.x1 = TAB.cx + TAB.w / 2; TAB.y1 = GROUND; TAB.y0 = GROUND - TAB.h;
const SCR = { x0: TAB.x0 + 6, y0: TAB.y0 + 7, x1: TAB.x1 - 6, y1: TAB.y1 - 11 };  // its screen
const LIGHT = { x: TAB.cx, y: TAB.y1 - 5.5, r: 2.2 };                              // its small teal light

// The frame on the screen, in drawing units (80 x 100), bold enough to stay clean at its small size: ground, the
// studio's house, its door, a hill, the sun.
const STROKES = [
  [[6, 82], [74, 82]],
  [[14, 82], [14, 56], [34, 38], [54, 56], [54, 82]],
  [[28, 82], [28, 66], [40, 66], [40, 82]],
  [[54, 70], [64, 61], [76, 68]],
  Array.from({ length: 17 }, (_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 16; return [60 + 10 * Math.cos(a), 22 + 10 * Math.sin(a)]; }),
];
const SEGS = [];                                                                  // [ax, ay, bx, by], [stroke, l0, l1]
STROKES.forEach((pts, s) => {
  let total = 0; for (let i = 1; i < pts.length; i++) total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  let acc = 0;
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    SEGS.push({ a: [...pts[i - 1], ...pts[i]], b: [s, acc / total, (acc + l) / total] }); acc += l; }
});
// the pen's position along stroke s at fraction f (for the small bright tip while it draws)
function tip(s, f) {
  const segs = SEGS.filter((g) => g.b[0] === s), g = segs.find((x) => f <= x.b[2]) || segs[segs.length - 1];
  const k = (f - g.b[1]) / Math.max(1e-6, g.b[2] - g.b[1]); return [g.a[0] + (g.a[2] - g.a[0]) * k, g.a[1] + (g.a[3] - g.a[1]) * k];
}

// ---- Timing ----
const WIPE = [0.7, 1.1];                         // the screen clears, top to bottom, for the next frame
const CAP_OUT = [0.5, 0.75];                     // the floor caption fades out over this, after the cover's hold
const DRAW0 = 1.25, STEP = 0.66, DUR = 0.52;     // stroke i draws over [DRAW0 + i STEP, + DUR]; the last lands at 4.41 s

// ---- Colours and type ----
const NAVY0 = '#0b1420', NAVY1 = '#12263a', INK = '#f4f1e8', AMBER = '#ffc857', SLATE = '#33496a', TEAL = '#5fd0c5';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const HEAD = [[['The answer isn’t a', INK]], [['bigger', AMBER], [' data centre.', INK]]];
const LABEL = ['Drawn by code · voice made by AI', 'sources on the page'];
const TAB_LABEL = ['the computers', 'we already have'];
const FIGURE_HEAD = 'all data centres, worldwide:', FIGURE = '≈ 415 TWh (2024)', FIGURE_SRC = 'IEA, as reported';   // IEA, Energy and AI (2025)

// ---- Layouts (screen px). pic: where the picture origin lands and its scale. ----
const LAY = {
  L: { head: { cx: 640, base: 124, size: 55, lead: 62, maxW: 528 }, pic: { x: 352, y: 298, s: 1 },
    side: { x: 380, capGap: 10, cap: 24, split: true, tabRight: 904, size: 32 },
    label: { cx: 640, top: 642, size: 24, lead: 27, maxW: 576, lines: LABEL } },
  // portrait (v0.4 of film 1, for Reels and Shorts): the label line in the top 120 px, as in the other portrait scenes; the
  // headline 14 px higher, for more air above the block (design.c); the picture 13 px to the left and the tablet's name
  // kept left of x 630, clear of the platform buttons; the floor caption and its source at 26 px, all above y 900
  P: { head: { cx: 360, base: 346, size: 62, lead: 72, maxW: 640 }, pic: { x: 100, y: 558, s: 1 },
    side: { x: 24, capGap: 10, cap: 26, fig: 32, figLead: 1.3, split: true, src: 26, tabRight: 630, size: 30 },   // the figure a step larger, on its own line with the source beside it, to read at feed size and stay left of x 630 (audience panel)
    label: { cx: 360, top: 40, size: 26, lead: 30, maxW: 680, lines: [LABEL.join(' · ')] } },
};

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (v) => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };
const ease = (v) => { v = clamp(v, 0, 1); return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; };

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor(NAVY0, 1);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene(), quad = new THREE.PlaneGeometry(2, 2);
  const v3 = (hex) => new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));

  const U = { uRes: { value: new THREE.Vector2(1280, 720) }, uO: { value: new THREE.Vector2(352, 222) }, uS: { value: 1 },
    uT: { value: 0 }, uHum: { value: 0 }, uLight: { value: 0 }, uP: { value: STROKES.length }, uOld: { value: 1 }, uWipe: { value: 0 },
    uTip: { value: new THREE.Vector3(0, 0, 0) },
    uSegA: { value: SEGS.map((g) => new THREE.Vector4(...g.a)) }, uSegB: { value: SEGS.map((g) => new THREE.Vector3(...g.b)) },
    uNavy0: { value: v3(NAVY0) }, uNavy1: { value: v3(NAVY1) }, uInk: { value: v3(INK) }, uAmber: { value: v3(AMBER) },
    uSlate: { value: v3(SLATE) }, uTeal: { value: v3(TEAL) } };
  const f = (n) => n.toFixed(2), N = SEGS.length;
  const mat = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float;
uniform vec2 uRes, uO; uniform float uS, uT, uHum, uLight, uP, uOld, uWipe; uniform vec3 uTip;
uniform vec4 uSegA[${N}]; uniform vec3 uSegB[${N}];
uniform vec3 uNavy0, uNavy1, uInk, uAmber, uSlate, uTeal;
const vec4 MONO = vec4(${f(MONO.x0)}, ${f(MONO.y0)}, ${f(MONO.x1)}, ${f(MONO.y1)});
const vec4 TAB = vec4(${f(TAB.x0)}, ${f(TAB.y0)}, ${f(TAB.x1)}, ${f(TAB.y1)});
const vec4 SCR = vec4(${f(SCR.x0)}, ${f(SCR.y0)}, ${f(SCR.x1)}, ${f(SCR.y1)});
const float GROUND = ${f(GROUND)}, K = ${f(K)}; const vec2 DEP = vec2(${f(MONO.dx)}, ${f(MONO.dy)});
float sdBox(vec2 p, vec4 r) { vec2 c = (r.xy + r.zw) * 0.5, h = (r.zw - r.xy) * 0.5, d = abs(p - c) - h; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float sdSeg(vec2 p, vec2 a, vec2 b) { vec2 e = b - a, w = p - a; return length(w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0)); }
float cross2(vec2 a, vec2 b) { return a.x * b.y - a.y * b.x; }
// signed distance to a convex quad a b c d (either winding)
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

  // the ground both stand on: a faint ink line, fading out at the picture's ends
  float gx = 1.0 - smoothstep(250.0, 330.0, abs(p.x - ${f(PW / 2)}));
  col = mix(col, uInk, 0.16 * gx * line(px(p.y - GROUND), 1.0));

  // the tablet's light: a soft teal halo and a pool on the ground under it (it brightens as each stroke lands)
  float dt = sdRBox(p, TAB, ${f(TAB.r)}), L = 0.75 + 0.5 * uLight;
  col += uTeal * L * (0.20 * exp(-max(px(dt), 0.0) / (16.0 * uS)) + 0.07 * exp(-max(px(dt), 0.0) / (60.0 * uS)));
  vec2 pq = (p - vec2(${f(TAB.cx)}, GROUND + 2.0)) / vec2(70.0, 7.0);
  col += uTeal * L * 0.20 * exp(-dot(pq, pq)) * step(GROUND, p.y);

  // the monolith's weight: a soft shade around it, so it sits heavy and still
  float dm = sdBox(p, MONO);
  float dAll = min(dm, sdQuad(p, MONO.xy, MONO.xy + DEP, MONO.zw + DEP, vec2(MONO.x, MONO.w)));
  col *= 1.0 - 0.28 * exp(-max(px(dAll), 0.0) / (26.0 * uS)) * step(0.0, dAll);

  // the power line: one thick line into the block's left face, fading out to the left; a faint hum travels along it
  float py = abs(p.y - ${f(POWER.y)});
  float inLine = step(p.x, MONO.x) * smoothstep(${f(POWER.x0)}, ${f(POWER.x0 + 150)}, p.x);
  float hum = 1.0 + uHum * 0.55 * pow(0.5 + 0.5 * sin(p.x * 0.07 - uT * 6.0), 3.0) - uHum * 0.08;
  col += uAmber * inLine * 0.09 * exp(-px(py) / (7.0 * uS)) * hum;
  col = mix(col, uAmber * 0.62 * hum, inLine * clamp(${f(POWER.w / 2)} * uS + 0.5 - px(py), 0.0, 1.0));
  // the monolith, a plain block seen a little from the side: a slate face, a darker side, a lighter top, 2 px ink edges.
  // Plain, dim, calm.
  float dTop = sdQuad(p, MONO.xy, MONO.xy + DEP, vec2(MONO.z, MONO.y) + DEP, vec2(MONO.z, MONO.y));
  float dSide = sdQuad(p, vec2(MONO.z, MONO.y), vec2(MONO.z, MONO.y) + DEP, MONO.zw + DEP, MONO.zw);
  if (dSide < 0.0) col = mix(uSlate * 0.80, uSlate * 0.62, (p.y - MONO.y) / (MONO.w - MONO.y));
  if (dTop < 0.0) col = uSlate * 1.45;
  if (dm < 0.0) { float yy = (p.y - MONO.y) / (MONO.w - MONO.y); col = mix(uSlate * 1.14, uSlate * 0.90, yy); }
  float edge = min(abs(dm), min(abs(dTop), abs(dSide)));
  col = mix(col, uInk, 0.82 * line(px(edge), 2.0));


  // the tablet: a dark body, a 3 px ink outline, a teal-lit screen with the frame on it, a small teal light
  if (dt < 0.0) col = mix(uNavy0, uNavy1, 0.5);
  float ds = sdBox(p, SCR);
  if (ds < 0.0) {
    vec2 sp = (p - SCR.xy) / K;                                    // drawing units, 80 x 100
    float sy = sp.y / (SCR.w - SCR.y);
    col = uTeal * mix(0.78, 0.58, sy) * (0.88 + 0.12 * L) + vec3(0.12) * exp(-length(sp - vec2(40.0, 34.0)) / 30.0);
    // the strokes drawn so far
    float d = 1e5;
    for (int i = 0; i < ${N}; i++) {
      vec4 a = uSegA[i]; vec3 b = uSegB[i];
      vec2 e = a.zw - a.xy, w = sp - a.xy; float h = clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
      float along = b.y + h * (b.z - b.y), frac = clamp(uP - b.x, 0.0, 1.0);
      bool vis = uOld > 0.5 ? sp.y > uWipe * 104.0 : along <= frac + 0.0001;
      if (vis && frac > 0.0) d = min(d, length(w - e * h));
    }
    col = mix(col, uNavy0, 0.92 * line(px(d * K), 1.8 * uS));
    // the wipe's edge, a thin bright scanline
    float wl = uOld * step(0.001, uWipe) * step(uWipe, 0.999);
    col = mix(col, uInk, wl * line(px((sp.y - uWipe * 104.0) * K), 2.0));
    // the pen's tip while it draws
    col = mix(col, uInk, uTip.z * exp(-length(sp - uTip.xy) * K * uS / 2.5));
  }
  col = mix(col, uInk, 0.55 * line(px(ds), 1.0));
  col = mix(col, uInk, line(px(dt), 3.0));
  float dl = length(p - vec2(${f(LIGHT.x)}, ${f(LIGHT.y)})) - ${f(LIGHT.r)};
  col += uTeal * (0.25 + 0.55 * uLight) * exp(-max(px(dl), 0.0) / (3.5 * uS));
  col = mix(col, mix(uTeal, vec3(0.85, 1.0, 0.97), 0.25 + 0.5 * uLight), clamp(0.5 - px(dl), 0.0, 1.0));

  col += (hash(fp) - 0.5) / 255.0;                                  // a fixed dither against banding
  gl_FragColor = vec4(col, 1.0);
}` });
  const bg = new THREE.Mesh(quad, mat); bg.frustumCulled = false; bg.renderOrder = 0; scene.add(bg);

  // flat type, drawn once per frame size on a 2D canvas laid over as a texture (as dc-cover)
  const hud = document.createElement('canvas'), g = hud.getContext('2d'), tex = new THREE.CanvasTexture(hud);
  tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.generateMipmaps = false;
  const hudMat = new THREE.ShaderMaterial({ uniforms: { map: { value: tex } }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = texture2D(map, vUv); }' });
  const hudMesh = new THREE.Mesh(quad, hudMat); hudMesh.frustumCulled = false; hudMesh.renderOrder = 1; scene.add(hudMesh);
  try { await Promise.all([document.fonts.load(`700 60px Inter`), document.fonts.load(`400 24px Inter`)]); } catch (e) { /* the fallback sans */ }

  let size = '';
  const boxes = {};
  let capA = 1;
  function drawHud(w, h, L) {
    if (hud.width !== w || hud.height !== h) { hud.width = w; hud.height = h; tex.dispose(); /* a new size needs new texture storage: three keeps the first size otherwise, and the switch of orientation would stretch the old picture */ }
    g.clearRect(0, 0, w, h);
    // headline: one block, its widest line fitted to maxW, the block centred, lines set left inside it
    const H = L.head; let fs = H.size; g.font = `700 ${fs}px ${FONT}`;
    const widthOf = (ln) => ln.reduce((a, [s]) => a + g.measureText(s).width, 0);
    let widest = Math.max(...HEAD.map(widthOf));
    if (widest > H.maxW) { fs = Math.floor(fs * H.maxW / widest); g.font = `700 ${fs}px ${FONT}`; widest = Math.max(...HEAD.map(widthOf)); }
    const x0 = Math.round(H.cx - widest / 2); g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    HEAD.forEach((ln, i) => { let x = x0; for (const [s, c] of ln) { g.fillStyle = c; g.fillText(s, x, H.base + i * H.lead * fs / H.size); x += g.measureText(s).width; } });
    boxes.head = { x0, x1: x0 + widest, top: H.base - fs * 0.73, bottom: H.base + (HEAD.length - 1) * H.lead * fs / H.size + fs * 0.24, size: fs };
    // label, ink at 70%, centred, never under 24 px; tightened a touch only if it would overflow
    const Lb = L.label; g.font = `400 ${Lb.size}px ${FONT}`; g.fillStyle = 'rgba(244,241,232,0.7)'; g.textAlign = 'center'; g.textBaseline = 'top';
    let lw = 0;
    Lb.lines.forEach((s, i) => { const m = g.measureText(s).width; g.letterSpacing = m > Lb.maxW ? `${-Math.min(0.8, (m - Lb.maxW) / s.length).toFixed(2)}px` : '0px';
      lw = Math.max(lw, g.measureText(s).width); g.fillText(s, Lb.cx, Lb.top + i * Lb.lead); g.letterSpacing = '0px'; });
    boxes.label = { x0: Lb.cx - lw / 2, x1: Lb.cx + lw / 2, top: Lb.top, bottom: Lb.top + (Lb.lines.length - 1) * Lb.lead + Lb.size * 1.0, size: Lb.size };
    // one sourced figure as a caption on the floor under the block, no box; the small tablet named above it, in teal
    const P = L.pic, S = L.side, gy = P.y + GROUND * P.s + S.capGap;
    g.save(); g.globalAlpha = capA;
    g.textAlign = 'left'; g.textBaseline = 'top';
    g.font = `400 ${S.cap}px ${FONT}`; const hw = g.measureText(FIGURE_HEAD + ' ').width;
    g.fillStyle = 'rgba(244,241,232,0.85)'; g.fillText(FIGURE_HEAD + ' ', S.x, gy);
    // split after the colon where one line would run on past the block, under the tablet
    const split = S.split, fx = split ? S.x : S.x + hw, fy = split ? gy + S.cap * (S.figLead || 1.2) : gy, ff = S.fig || S.cap;
    // a larger figure keeps the head's baseline
    g.font = `700 ${ff}px ${FONT}`; const fw = g.measureText(FIGURE).width; g.fillText(FIGURE, fx, fy - (ff - S.cap) * 0.97);
    // the source: under the caption, or (split) beside the figure on its line, smaller
    const sx = split ? fx + fw + 14 : S.x, sy = split ? fy + (S.src ? 0 : 3) : fy + S.cap * 1.3;
    const sfs = S.src || 20; g.font = `400 ${sfs}px ${FONT}`; g.fillStyle = 'rgba(244,241,232,0.7)'; g.fillText(FIGURE_SRC, sx, sy); const sw = g.measureText(FIGURE_SRC).width;
    g.restore();
    boxes.caption = { x0: S.x, x1: Math.max(S.x + hw, sx + sw), top: gy, bottom: Math.max(fy + S.cap, sy + sfs) };
    g.font = `600 ${S.size}px ${FONT}`; g.fillStyle = TEAL; g.textAlign = 'center';
    const tw = Math.max(...TAB_LABEL.map((s) => g.measureText(s).width)), tcx = Math.min(P.x + TAB.cx * P.s, S.tabRight - tw / 2);
    const tTop = P.y + TAB.y0 * P.s - 18 - TAB_LABEL.length * S.size * 1.15;
    TAB_LABEL.forEach((s, i) => g.fillText(s, tcx, tTop + i * S.size * 1.15));
    boxes.tabLabel = { x0: tcx - tw / 2, x1: tcx + tw / 2, top: tTop, bottom: tTop + TAB_LABEL.length * S.size * 1.15 };
    boxes.picture = { monoX0: P.x + MONO.x0 * P.s, monoX1: P.x + (MONO.x1 + MONO.dx) * P.s, monoTop: P.y + (MONO.y0 + MONO.dy) * P.s, ground: P.y + GROUND * P.s,
      tab: [P.x + TAB.x0 * P.s, P.y + TAB.y0 * P.s, P.x + TAB.x1 * P.s, P.y + TAB.y1 * P.s], ratio: (GROUND - MONO.y0 - MONO.dy) / TAB.h };
    tex.needsUpdate = true;
  }

  function render(time, w, h) {
    const t = reduced ? 0 : clamp(time, 0, meta.seconds), L = h > w ? LAY.P : LAY.L;
    const ca = Math.round((1 - smooth((t - CAP_OUT[0]) / (CAP_OUT[1] - CAP_OUT[0]))) * 32) / 32;
    if (`${w}x${h}` !== size || ca !== capA) { if (`${w}x${h}` !== size) renderer.setSize(w, h, false); size = `${w}x${h}`; capA = ca; drawHud(w, h, L); }
    U.uRes.value.set(w, h); U.uO.value.set(L.pic.x, L.pic.y); U.uS.value = L.pic.s; U.uT.value = t;
    // the hum: in from 0.5 s, out by 5.8 s, so the last frame is the cover again
    U.uHum.value = smooth((t - 0.5) / 0.5) * (1 - smooth((t - 5.0) / 0.8));
    // the tablet: the held frame, wiped, then drawn again stroke by stroke
    const old = t < WIPE[1]; U.uOld.value = old ? 1 : 0; U.uWipe.value = old ? ease((t - WIPE[0]) / (WIPE[1] - WIPE[0])) : 0;
    let P = 0, tp = [0, 0, 0], light = 0;
    STROKES.forEach((_, i) => {
      const s0 = DRAW0 + i * STEP, k = clamp((t - s0) / DUR, 0, 1), e = ease(k); P += old ? 1 : e;
      if (!old && k > 0 && k < 1) { const [x, y] = tip(i, e); tp = [x, y, Math.sin(Math.PI * k) ** 0.5]; }
      if (t > s0 + DUR) light = Math.max(light, Math.exp(-(t - s0 - DUR) / 0.28));          // a pulse as each stroke lands
      if (k > 0 && k < 1) light = Math.max(light, 0.35 * Math.sin(Math.PI * k));             // and a glow while it draws
    });
    if (t > WIPE[0]) light = Math.max(light, 0.6 * Math.exp(-Math.abs(t - (WIPE[0] + WIPE[1]) / 2) / 0.18));
    U.uP.value = P; U.uTip.value.set(...tp); U.uLight.value = light;
    renderer.render(scene, camera);
  }
  return { render, boxes, dispose() { quad.dispose(); mat.dispose(); hudMat.dispose(); tex.dispose(); renderer.dispose(); } };
}
