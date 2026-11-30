// Beat 1 of the data-centres film 2, "The number", 8 s. It starts from the cover's composition (257 lit houses, each
// 10,000 homes; under them the "≈" and the planned campus of eight low blocks with its own short power line), then the
// campus becomes its own meter: the house field rises, the campus settles below, and out of the campus grows an empty
// outline exactly the size and shape of the whole house field. "1 GW" lifts off the campus's meter plate and grows to a
// 120 px hero number over that outline. Then, row by row from the campus up, the outline fills with the same grid of
// house outlines as the field, at half its brightness, to 99.5% of its area (8.76 TWh flat out against the 8.8 TWh
// Scotland's homes used in 2024): a hairline at the top stays empty. When it is full the "≈" lands between two equal
// areas. At 4 s the household count lands over the field and a warm sweep runs down its rows (brighter, never dimmer);
// from 5.3 s both outlines trace the same stepped shape, and at 6.2 s the two equal areas brighten together, once.
// A comparison of equal size: nothing flows from the houses to the campus, and no house dims.
// Portrait keeps y 880 to 1100 free for captions. render(t) is a pure function of t. WebGL through the THREE passed
// in: one full-frame shader draws the ground, the houses (from a data texture built from the list of 257), the meter
// and the campus; a 2D canvas on a second quad carries the type. A lab scene component (see ../harness.js).
// Apache-2.0. By the studio's scene-smith for c.productions-datacentres.
export const meta = {
  id: 'dc-number-2',
  title: 'The number: one campus, its own meter, all homes',
  beat: 'Beat 1 of film 2, "The number". 1 GW flat out is about the electricity of 2.5 million homes; Scotland has 2.57 million households. The campus fills its own meter to the size of the whole house field: a comparison of equal size, not a transfer.',
  seconds: 8,
  sources: [
    { title: 'Scottish Government, Energy Statistics for Scotland Q3 2025 (8.8 TWh domestic electricity, 2024)', url: 'https://www.gov.scot/publications/energy-statistics-for-scotland-q3-2025/pages/electricity-consumption/' },
    { title: 'National Records of Scotland, Households and Dwellings in Scotland 2025 (2.57 million households)', url: 'https://nrscotland.gov.uk/publications/households-and-dwellings-in-scotland-2025/' },
    { title: 'Chapelcross 1 GW campus as reported (Data Centre Dynamics)', url: 'https://datacenterdynamics.com/en/news/plans-filed-for-1gw-data-center-campus-at-former-nuclear-plant-in-scotland/' },
    { title: 'Chapelcross campus status (APRS, ref 26/1649/PIP)', url: 'https://aprs.scot/chapelcross-data-centre/' },
    { title: 'The arithmetic: site/productions/data-centres/fact-check.md', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/dev/site/productions/data-centres/fact-check.md' },
  ],
};

// ---- The numbers ----
const HOUSEHOLDS = 2.57e6, PER_HOUSE = 10000;          // NRS 2025; one house shape per 10,000 homes
const TOTAL = Math.round(HOUSEHOLDS / PER_HOUSE);      // 257
const FLAT_OUT_TWH = 1 * 8760 / 1000, HOMES_TWH = 8.8; // 1 GW for a year; Scotland's domestic electricity, 2024
const SHARE = FLAT_OUT_TWH / HOMES_TWH;                // 0.995: how full the meter is drawn
const HOMES_2024 = 2.55e6, HOMES_EQ = SHARE * HOMES_2024; // about 2.54 million average homes: "≈ 2.5 million"
if (Math.abs(SHARE - 1) > 0.01) throw new Error(`"≈" needs equal size; the share is ${SHARE}`);
if (HOMES_EQ < 2.45e6 || HOMES_EQ > 2.6e6) throw new Error(`"2.5 million homes" does not hold: ${HOMES_EQ}`);

// ---- The field, as on the cover: 29 columns, 9 rows, the last row 25 wide, centred. 232 + 25 = 257, all lit. ----
const PX = 32, PY = 31, COLS = 29, ROWS = 9, HALF = 14, LAST = 12, FS = 22 / 32;
const houses = [];
for (let r = 0; r < ROWS; r++) for (let c = -HALF; c <= HALF; c++) {
  if (r === ROWS - 1 && Math.abs(c) > LAST) continue;
  houses.push({ r, c, lit: true });
}
const nLit = houses.filter((h) => h.lit).length;
if (houses.length !== 257 || TOTAL !== 257 || nLit !== 257) throw new Error(`count: ${houses.length} drawn, ${nLit} lit, figure ${TOTAL}`);
export const numbers = { TOTAL, DRAWN: houses.length, LIT: nLit, SHARE, HOMES_EQ };

// ---- Shapes in picture units (1 unit = 1 px in portrait) ----
// The field's silhouette, origin at its top centre: eight full rows, then the shorter last row. The meter is the same shape.
const FW = (HALF * PX + 13) * FS;                      // half width, about 317
const FW2 = (LAST * PX + 13) * FS;                     // half width of the last row, about 273
const FH = ((ROWS - 1) * PY + 27) * FS;                // height, about 189
const FSTEP = (ROWS - 1) * PY * FS - 1.5;              // where the last row starts, about 169
// The meter is filled to 99.5% of the silhouette's area: the empty hairline at the top is 0.5% of it.
const AREA = 2 * FW * FSTEP + 2 * FW2 * (FH - FSTEP), GAP_H = (1 - SHARE) * AREA / (2 * FW), LEVEL = 1 - GAP_H / FH;
if (Math.abs((AREA - GAP_H * 2 * FW) / AREA - SHARE) > 1e-9) throw new Error('meter area');
// The campus, origin at the top centre of its blocks: two rows of four, its site outline, its own short supply.
const CB = { x0: -100, x1: 100, y0: 0, y1: 72, bw: 50, bh: 36, roof: 8 };
const SITE = { x0: -112, x1: 112, y0: -12, y1: 84 }, FEED = 106, POOL = 91;

// ---- Colours and type ----
const NAVY0 = '#0b1420', NAVY1 = '#12263a', INK = '#f4f1e8', AMBER = '#ffc857', SLATE = '#33496a';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const LABEL = 'Drawn by code · voice made by AI · sources on the page';
const HERO = '1 GW', SUB = 'flat out ≈ 2.5 million homes’ electricity', SCOT = 'Scotland: 2.57 million households (NRS, 2025)';

// ---- Layouts (screen px). f0/c0: field and campus at the start (the cover's stack); f1/m1/c1: at the end. ----
const LAY = {
  P: { s: 1, label: [18, 166, 26, 24], f0: [360, 440], c0: [360, 440 + FH + 65], f1: [360, 266], m1: [360, 545],
    c1: [210, 545 + FH + 30], ax0: [360, 440 + FH + 31], ax1: [500, 266 + FH + 45], approx: 92,
    hero: 120, sub: 32, scot: { size: 32, x: 360, base: 240 }, legend0: 30, legend: 38, each: 26, eachAt: [43, 266 + FH + 40] },
  L: { s: 0.74, label: [40, 26, 22, 22], f0: [640, 130], c0: [640, 130 + (FH + 65) * 0.74], f1: [334, 290], m1: [946, 290],
    c1: [946 - 150 * 0.74, 290 + (FH + 26) * 0.74], ax1: [640, 290 + FH * 0.37], approx: 76,
    hero: 100, sub: 24, scot: { size: 28, x: 334, base: 262 }, legend0: 24, legend: 28, each: 24, eachAt: [334 - FW * 0.74, 290 + FH * 0.74 + 36] },
};
LAY.L.ax0 = [640, 130 + (FH + 31) * 0.74];

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (v) => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };
const lerp = (a, b, k) => a + (b - a) * k;
const k = (t, a, b) => smooth((t - a) / (b - a));
const back = (v) => { v = clamp(v, 0, 1); const s = 1.7; return 1 + (s + 1) * Math.pow(v - 1, 3) + s * Math.pow(v - 1, 2); };

// Every moving value, from t alone
function timeline(t) {
  return {
    move: k(t, 0.35, 1.3),                 // field up, campus down
    hero: k(t, 0.25, 1.25),                // "1 GW" from the plate to the meter, 22 px to hero size
    grow: k(t, 1.1, 1.9),                  // the empty meter outline rises out of the campus
    sub: k(t, 1.5, 2.0),                  // "flat out ≈ 2.5 million homes' electricity"
    level: LEVEL * k(t, 1.95, 3.8),        // the meter's houses fill in from the campus up, to 99.5% of its area
    pool: 1 - k(t, 0.25, 0.75),            // the cover's glow strip gives way to the meter
    axOut: 1 - k(t, 0.3, 0.7),             // the cover's "≈" goes...
    axIn: clamp((t - 3.75) / 0.45, 0, 1),  // ...and lands again between the two equal areas
    legend: k(t, 0.3, 1.3), full: k(t, 3.75, 4.1),  // the campus legend grows as it moves; its "≈" turns amber when full
    eachOut: 1 - k(t, 0.2, 0.55), each: k(t, 1.0, 1.5),                 // "each house = 10,000 homes" moves to the field
    scot: k(t, 4.0, 4.5),                  // the household count
    sweep: (t - 4.0) / 1.0 * (ROWS + 3) - 1.5, sweepOn: k(t, 3.95, 4.1) * (1 - k(t, 5.1, 5.4)),
    twin: k(t, 5.3, 5.8) * (0.6 + 0.4 * (1 - k(t, 7.0, 7.6))),  // both outlines, the same stepped shape
    pulse: Math.sin(Math.PI * clamp((t - 6.2) / 1.3, 0, 1)) ** 2,   // the two equal areas brighten together, once
    amp: k(t, 0.5, 1.0),                   // faint window flicker, as on the cover
  };
}

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor(NAVY0, 1);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene(), quad = new THREE.PlaneGeometry(2, 2);
  const v3 = (hex) => new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));

  // one texel per grid cell: r = 255 for a lit house; g = a fixed per-house phase (a seeded hash, as on the cover)
  const cells = new Uint8Array(COLS * ROWS * 4);
  for (const h of houses) { const i = (h.r * COLS + h.c + HALF) * 4, n = h.r * COLS + h.c + HALF;
    cells[i] = h.lit ? 255 : 0; cells[i + 1] = (Math.imul(n + 1, 2654435761) >>> 24) & 255; cells[i + 3] = 255; }
  const cellTex = new THREE.DataTexture(cells, COLS, ROWS, THREE.RGBAFormat); cellTex.magFilter = cellTex.minFilter = THREE.NearestFilter; cellTex.needsUpdate = true;

  const V2 = () => ({ value: new THREE.Vector2() }), F = (v = 0) => ({ value: v });
  const U = { uRes: V2(), uF: V2(), uM: V2(), uC: V2(), uS: F(1), uCells: { value: cellTex }, uT: F(), uAmp: F(), uGrow: F(), uLevel: F(),
    uPool: F(1), uSweep: F(), uSweepOn: F(), uTwin: F(), uPulse: F(),
    uNavy0: { value: v3(NAVY0) }, uNavy1: { value: v3(NAVY1) }, uInk: { value: v3(INK) }, uAmber: { value: v3(AMBER) }, uSlate: { value: v3(SLATE) } };
  const f = (n) => n.toFixed(2);
  const mat = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float;
uniform vec2 uRes, uF, uM, uC; uniform float uS, uT, uAmp, uGrow, uLevel, uPool, uSweep, uSweepOn, uTwin, uPulse; uniform sampler2D uCells;
uniform vec3 uNavy0, uNavy1, uInk, uAmber, uSlate;
const float PX = ${f(PX)}, PY = ${f(PY)}, FS = ${FS.toFixed(5)}, FW = ${f(FW)}, FW2 = ${f(FW2)}, FH = ${f(FH)}, FSTEP = ${f(FSTEP)};
const vec4 CB = vec4(${f(CB.x0)}, ${f(CB.y0)}, ${f(CB.x1)}, ${f(CB.y1)});
const vec4 SITE = vec4(${f(SITE.x0)}, ${f(SITE.y0)}, ${f(SITE.x1)}, ${f(SITE.y1)});
float sdHouse(vec2 p) {
  vec2 v[5]; v[0] = vec2(-13.0, 27.0); v[1] = vec2(13.0, 27.0); v[2] = vec2(13.0, 12.0); v[3] = vec2(0.0, 0.0); v[4] = vec2(-13.0, 12.0);
  float d = dot(p - v[0], p - v[0]), s = 1.0;
  for (int i = 0; i < 5; i++) { vec2 a = v[i], b = v[i == 4 ? 0 : i + 1], e = b - a, w = p - a;
    vec2 q = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0); d = min(d, dot(q, q));
    bvec3 c = bvec3(p.y >= a.y, p.y < b.y, e.x * w.y > e.y * w.x); if (all(c) || all(not(c))) s = -s; }
  return s * sqrt(d);
}
float sdBox(vec2 p, vec4 r) { vec2 c = (r.xy + r.zw) * 0.5, h = (r.zw - r.xy) * 0.5, d = abs(p - c) - h; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
// the field's stepped silhouette (and the meter's): eight full rows, then the shorter last row
float sdStep(vec2 p) { return min(sdBox(p, vec4(-FW, 0.0, FW, FSTEP)), sdBox(p, vec4(-FW2, FSTEP - 2.0, FW2, FH))); }
float px(float d) { return d * uS; }
float pxF(float d) { return d * uS * FS; }
float line(float dpx, float w) { return clamp(w * 0.5 + 0.5 - abs(dpx), 0.0, 1.0); }
// one grid of houses, as on the cover; b = brightness (1 the field, 0.5 the meter), sw = extra light, clipY = drawn below
vec3 houses(vec3 col, vec2 q, float b, float sw, float clipY) {
  float c = floor(q.x / PX + 0.5), r = floor(q.y / PY);
  if (r < 0.0 || r >= ${ROWS}.0 || abs(c) > ${HALF}.0 || q.y < clipY) return col;
  vec4 cell = texture2D(uCells, vec2((c + ${HALF}.0 + 0.5) / ${COLS}.0, (r + 0.5) / ${ROWS}.0));
  if (cell.r < 0.5) return col;
  vec2 lp = q - vec2(c * PX, r * PY);
  float dpx = pxF(sdHouse(lp)), inside = clamp(0.5 - dpx, 0.0, 1.0);
  float fl = 1.0 - uAmp * 0.08 * (0.5 + 0.5 * sin(uT * (2.0 + 3.0 * cell.g) + cell.g * 40.0));
  col = mix(col, uAmber * (0.10 + 0.25 * sw) * b + col * 0.9, inside);
  vec4 wb = vec4(-4.5, 13.5, 4.5, 22.0);
  float win = clamp(0.5 - pxF(sdBox(lp, wb)), 0.0, 1.0);
  col = mix(col, mix(vec3(1.0, 0.88, 0.55) * fl, vec3(1.0, 0.97, 0.86), clamp(sw, 0.0, 1.0)), win * b);
  col += uAmber * (0.10 * fl + 0.25 * sw) * b * exp(-pxF(max(sdBox(lp, wb), 0.0)) / 3.0) * inside;
  return mix(col, mix(uAmber * 0.95, vec3(1.0, 0.92, 0.7), clamp(sw, 0.0, 1.0)), line(dpx, 2.0 + sw) * b);
}
void main() {
  vec2 fp = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec3 col = mix(uNavy0, uNavy1, smoothstep(0.0, 1.0, clamp(fp.y / uRes.y, 0.0, 1.0)));
  float vig = length((fp / uRes - 0.5) * vec2(1.0, 0.8)); col *= 1.0 - 0.25 * smoothstep(0.35, 0.85, vig);

  // ---- the house field ----
  vec2 p = (fp - uF) / uS, q = p / FS;
  float dfield = sdStep(p);
  col += uAmber * 0.07 * exp(-max(px(dfield), 0.0) / 40.0);
  // the field's outline, the same stepped shape as the meter's (traced from 5.3 s)
  col = mix(col, uInk, uTwin * 0.75 * line(px(dfield - 7.0), 1.5));

  // ---- the meter: the campus's own, exactly the field's shape; its outline rises out of the campus, amber fills it ----
  vec2 m = (fp - uM) / uS;
  float dm = sdStep(m), shown = step(0.001, uGrow) * smoothstep(FH * (1.0 - uGrow) - 9.0, FH * (1.0 - uGrow) - 7.0, m.y);
  float top = FH * (1.0 - uLevel), inFill = step(top, m.y) * step(dm, 0.0) * step(0.0005, uLevel);
  col += uAmber * uGrow * (0.04 + 0.06 * uLevel + 0.05 * uPulse) * exp(-max(px(dm), 0.0) / 36.0);
  col += uAmber * 0.035 * inFill;
  // the same grid as the field, at half its brightness, filled in from the bottom
  if (uLevel > 0.0005) col = houses(col, m / FS, 0.5 + 0.25 * uPulse, 0.0, top / FS);
  // the level: a thin line; at the end it marks the empty hairline (0.5%) at the top
  col = mix(col, uAmber, 0.8 * line(px(m.y - top), 1.5) * step(dm, 0.0) * step(0.0005, uLevel));
  col = mix(col, uInk, shown * (0.55 + 0.25 * uTwin) * line(px(dm - 7.0), 1.5));
  // gauge ticks on its right edge, outside the outline
  float tk = line(px(mod(m.y + FH / 20.0, FH / 10.0) - FH / 20.0), 1.5) * step(FW + 12.0, m.x) * step(m.x, FW + 20.0) * step(0.0, m.y) * step(m.y, FH);
  col = mix(col, uInk, tk * 0.5 * shown);

  // ---- the campus, as on the cover ----
  vec2 c2 = (fp - uC) / uS;
  float dc = sdBox(c2, CB), glowK = 1.0 + 0.6 * uLevel;
  col += uAmber * glowK * (0.20 * exp(-max(px(dc), 0.0) / 30.0) + 0.06 * exp(-max(px(dc), 0.0) / 110.0));
  // the cover's glow strip at its foot, as wide as the field: it gives way to the meter
  float poolX = 1.0 - smoothstep(FW - 18.0, FW + 4.0, abs(c2.x)), sy = abs(c2.y - ${f(POOL)});
  col += uAmber * uPool * poolX * (exp(-max(sy - 6.0, 0.0) / 10.0) * 0.30 + exp(-max(sy - 6.0, 0.0) / 28.0) * 0.07);
  col = mix(col, uAmber * 0.78, uPool * poolX * (1.0 - smoothstep(5.0, 7.0, sy)) * 0.9);
  // its own supply, a short thick line up from the grid below
  float fy = clamp((c2.y - CB.w) / ${f(FEED - CB.y1)}, 0.0, 1.0), fade = 1.0 - smoothstep(0.55, 1.0, fy);
  float inFeed = step(CB.w, c2.y) * step(c2.y, ${f(FEED)});
  col += uAmber * fade * inFeed * (0.25 * exp(-px(abs(c2.x)) / 10.0)) * glowK;
  col = mix(col, uAmber, fade * inFeed * line(px(abs(c2.x)), 6.0 * uS + 1.0));
  // the stem from the campus up into its meter (the campus's own; the field has no line to it)
  float stemTop = (uM.y - uC.y) / uS + FH - 1.0;
  float inStem = step(stemTop, c2.y) * step(c2.y, SITE.y) * uGrow;
  col = mix(col, uAmber, inStem * line(px(abs(c2.x)), 6.0 * uS + 1.0) * (0.5 + 0.5 * step(0.002, uLevel)));
  col = mix(col, uInk, 0.55 * line(px(sdBox(c2, SITE)), 1.0));
  if (dc < 0.0) {
    float ly = mod(c2.y - CB.y, ${f(CB.bh)}), face = ly / ${f(CB.bh)};
    col = (ly < ${f(CB.roof)}) ? mix(uSlate * 1.55, uSlate * 1.35, ly / ${f(CB.roof)}) : mix(uSlate * 1.08, uSlate * 0.92, face);
    col = mix(col, uAmber, 0.16 + 0.08 * uLevel);
    col = mix(col, uInk, 0.5 * line(px(ly - ${f(CB.roof)}), 1.0));
    float bx = mod(c2.x - CB.x, ${f(CB.bw)}), wk = floor((bx - 7.0) / 9.0), wx = bx - 7.0 - wk * 9.0;
    float wrow = (ly > 13.0 && ly < 19.0) || (ly > 25.0 && ly < 31.0) ? 1.0 : 0.0;
    float lit = wrow * step(0.0, wk) * step(wk, 4.0) * step(wx, 5.0);
    col = mix(col, mix(uAmber, vec3(1.0, 0.94, 0.78), 0.25 + 0.4 * uLevel), lit * 0.95);
  }
  { vec2 b = (c2 - CB.xy) / vec2(${f(CB.bw)}, ${f(CB.bh)}); vec2 g = abs(fract(b + 0.5) - 0.5) * vec2(${f(CB.bw)}, ${f(CB.bh)});
    float inside = step(-1.0 / uS, -dc), e = min(px(g.x), px(g.y)); col = mix(col, uInk, 0.92 * inside * clamp(1.5 - e, 0.0, 1.0));
    float seam = line(px(c2.y - (CB.y + ${f(CB.bh)})), 3.0 * uS + 0.5) * step(abs(c2.x), CB.z);
    col = mix(col, uAmber, seam * 0.9); }

  // ---- the houses: all 257 lit, every frame; the 4 s sweep and the 6.2 s pulse only brighten ----
  { float r = floor(q.y / PY); col = houses(col, q, 1.0, uSweepOn * exp(-pow(r - uSweep, 2.0) / 1.6) + 0.35 * uPulse, -1.0e4); }
  gl_FragColor = vec4(col, 1.0);
}` });
  const bg = new THREE.Mesh(quad, mat); bg.frustumCulled = false; bg.renderOrder = 0; scene.add(bg);

  // the type, redrawn per frame on a 2D canvas (the hero number moves and grows)
  const hud = document.createElement('canvas'), g = hud.getContext('2d'), tex = new THREE.CanvasTexture(hud);
  tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false; tex.colorSpace = THREE.SRGBColorSpace;
  const hudMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false });
  const hudMesh = new THREE.Mesh(quad, hudMat); hudMesh.frustumCulled = false; hudMesh.renderOrder = 1; scene.add(hudMesh);
  const house = (hx, hy, hs) => { g.beginPath(); [[-13, 27], [13, 27], [13, 12], [0, 0], [-13, 12]].forEach(([a, b], i) => (i ? g.lineTo(hx + a * hs, hy + b * hs) : g.moveTo(hx + a * hs, hy + b * hs))); g.closePath(); };
  // a run of words and house icons, as on the cover
  const runs = (items, x, base, sz, align) => {
    const hs = sz * 0.78 / 27, iw = 26 * hs, sp = sz * 0.28; g.textAlign = 'left';
    const w = items.reduce((a, r) => a + (typeof r === 'string' ? g.measureText(r).width : iw + 2 * sp), 0);
    let cx = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
    for (const r of items) {
      if (typeof r === 'string') { g.fillText(r, cx, base); cx += g.measureText(r).width; continue; }
      const ix = cx + sp + iw / 2, iy = base - 27 * hs; house(ix, iy, hs); g.strokeStyle = AMBER; g.lineWidth = 2; g.stroke();
      g.fillStyle = '#ffe08c'; g.fillRect(ix - 4.5 * hs, iy + 13.5 * hs, 9 * hs, 8.5 * hs); g.fillStyle = INK;
      cx += iw + 2 * sp;
    }
  };
  const fit = (text, size, weight, maxW, floor) => { let s = size; g.font = `${weight} ${s}px ${FONT}`; const w = g.measureText(text).width;
    if (w > maxW) { s = Math.max(floor, Math.floor(size * maxW / w)); g.font = `${weight} ${s}px ${FONT}`; } return s; };

  function drawHud(w, h, L, T, P) {
    if (hud.width !== w || hud.height !== h) { hud.width = w; hud.height = h; tex.dispose(); /* a new size needs new texture storage: three keeps the first size otherwise, and the 16:9 switch would stretch the old picture */ }
    g.clearRect(0, 0, w, h); g.letterSpacing = '0px';
    const S = L.s, portrait = h >= w;
    // the label line, as on the cover
    let lfs = L.label[2]; g.font = `400 ${lfs}px ${FONT}`; const lw = g.measureText(LABEL).width, room = w - 2 * L.label[0];
    if (lw > room) { lfs = Math.max(L.label[3], Math.floor(lfs * room / lw * 10) / 10); g.font = `400 ${lfs}px ${FONT}`; }
    g.fillStyle = 'rgba(244,241,232,0.7)'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText(LABEL, L.label[0], L.label[1]);
    g.textBaseline = 'alphabetic';

    // the meter plate on the campus face, as on the cover: a dark plate, a gauge with its needle at the stop
    const [cx, cy] = P.c, mw = 98 * S, mh = 25 * S, mx = cx - mw / 2, my = cy + (CB.bh + CB.roof + 1.5) * S;
    g.fillStyle = NAVY0; g.strokeStyle = INK; g.lineWidth = Math.max(1, 1.5 * S); g.beginPath(); g.roundRect(mx, my, mw, mh, 4 * S); g.fill(); g.stroke();
    const gx = mx + 17 * S, gy = my + 19 * S, gr = 10 * S;
    g.beginPath(); g.arc(gx, gy, gr, Math.PI, 2 * Math.PI); g.strokeStyle = 'rgba(244,241,232,0.8)'; g.stroke();
    g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx + gr * 0.95 * Math.cos(-0.12), gy - gr * 0.95 * Math.sin(0.12)); g.strokeStyle = AMBER; g.lineWidth = Math.max(1.5, 2.5 * S); g.stroke();

    // the hero "1 GW": from the plate (22 px) to the middle of the meter (hero size)
    const [mxc, myt] = P.m, MH = FH * S, MW = 2 * FW * S;
    const hs0 = 22 * S, hx0 = mx + 33 * S, hy0 = my + 20.5 * S;
    const hsz = lerp(hs0, L.hero, T.hero);
    g.font = `700 ${hsz}px ${FONT}`; const hw = g.measureText(HERO).width;
    const hyB = myt + MH * 0.6;
    const hxL = lerp(hx0, mxc - hw / 2, T.hero), hy = lerp(hy0, hyB, T.hero);
    // the line under it, fitted inside the meter, never under 24 px
    const subS = fit(SUB, L.sub, 600, MW - 24 * S, 24), subY = myt + MH * 0.9;
    const drawWords = (cHero, cSub) => {
      // a navy halo under the words, so they read over the meter's houses
      g.lineJoin = 'round'; g.strokeStyle = NAVY0; g.textAlign = 'left'; g.font = `700 ${hsz}px ${FONT}`;
      g.lineWidth = Math.max(3, hsz * 0.12); g.strokeText(HERO, hxL, hy); g.fillStyle = cHero; g.fillText(HERO, hxL, hy);
      if (T.sub > 0) { g.globalAlpha = T.sub; g.textAlign = 'center'; g.font = `600 ${subS}px ${FONT}`; const sy = subY + (1 - T.sub) * 10;
        g.lineWidth = 10; g.strokeText(SUB, mxc, sy); g.fillStyle = cSub; g.fillText(SUB, mxc, sy); g.globalAlpha = 1; }
    };
    drawWords(AMBER, INK);

    // the cover's thin bracket under the field, its tick at the "≈"; it goes with the cover's "≈"
    if (T.axOut > 0) { const [fx, fy] = P.f, by = fy + (FH + 5) * S, tick = 6 * S; g.globalAlpha = T.axOut;
      g.strokeStyle = 'rgba(255,200,87,0.55)'; g.lineWidth = Math.max(1, 1.5 * S); g.beginPath();
      g.moveTo(fx - FW * S, by - tick); g.lineTo(fx - FW * S, by); g.lineTo(fx + FW * S, by); g.lineTo(fx + FW * S, by - tick);
      g.moveTo(fx, by); g.lineTo(fx, by + tick); g.stroke(); g.globalAlpha = 1; }
    // the "≈": on the cover between field and campus; it leaves, and lands again between the two equal areas
    g.textAlign = 'center'; g.textBaseline = 'middle';
    if (T.axOut > 0) { g.globalAlpha = T.axOut; g.font = `700 ${84 * S}px ${FONT}`; g.fillStyle = AMBER;
      g.fillText('≈', lerp(P.ax0[0], P.ax1[0], T.move), lerp(P.ax0[1], P.ax1[1], T.move)); g.globalAlpha = 1; }
    if (T.axIn > 0) { const sc = back(T.axIn); g.globalAlpha = clamp(T.axIn * 2, 0, 1); g.font = `700 ${L.approx * sc}px ${FONT}`; g.fillStyle = AMBER;
      g.fillText('≈', P.ax1[0], P.ax1[1]); g.globalAlpha = 1; }
    g.textBaseline = 'alphabetic';

    // legends. "each [house] = 10,000 homes": beside the campus on the cover, then under the field, one line.
    // "campus, flat out / ≈ all homes": beside the campus throughout, as on the cover, growing to 36 px or more.
    const lgap = 12 * S;
    { const sz = L.legend0, b1 = cy + (CB.y1 / 2) * S - 0.12 * sz, b2 = b1 + 1.25 * sz;
      if (T.eachOut > 0) { g.globalAlpha = T.eachOut; g.font = `400 ${sz}px ${FONT}`; g.fillStyle = INK;
        runs(['each', {}, '='], cx + SITE.x0 * S - lgap, b1, sz, 'right'); runs(['10,000 homes'], cx + SITE.x0 * S - lgap, b2, sz, 'right'); }
      if (T.each > 0) { const e = L.each; g.globalAlpha = T.each; g.font = `400 ${e}px ${FONT}`; g.fillStyle = INK;
        runs(['each', {}, '= 10,000 homes'], L.eachAt[0], L.eachAt[1], e, 'left'); }
      g.globalAlpha = 1; }
    { const sz = lerp(L.legend0, L.legend, T.legend), b1 = cy + (CB.y1 / 2) * S - 0.12 * sz, b2 = b1 + 1.2 * sz, rx = cx + SITE.x1 * S + lgap;
      g.font = `400 ${sz}px ${FONT}`; g.textAlign = 'left'; g.fillStyle = INK; g.fillText('campus, flat out', rx, b1);
      g.fillStyle = INK; g.fillText('\u2248 all homes', rx, b2);
      if (T.full > 0) { g.globalAlpha = T.full; g.fillStyle = AMBER; g.fillText('\u2248 all homes', rx, b2); g.globalAlpha = 1; } }

    // the household count lands over the field at 4 s
    if (T.scot > 0) { const Q = L.scot, maxW = portrait ? w - 36 : 2 * FW * S + 120;
      const qs = fit(SCOT, Q.size, 700, maxW, 24); g.textAlign = 'center'; g.globalAlpha = T.scot; g.fillStyle = INK;
      const words = SCOT.split(': '); g.font = `700 ${qs}px ${FONT}`;
      const w1 = g.measureText(words[0] + ': ').width, wAll = g.measureText(SCOT).width, x0 = Q.x - wAll / 2, yb = Q.base - (1 - T.scot) * 18;
      g.textAlign = 'left'; g.fillStyle = INK; g.fillText(words[0] + ': ', x0, yb);
      g.fillStyle = AMBER; g.fillText(words[1], x0 + w1, yb); g.globalAlpha = 1; }
    tex.needsUpdate = true;
  }

  function render(time, w, h) {
    const t = reduced ? meta.seconds : clamp(time, 0, meta.seconds), L = h >= w ? LAY.P : LAY.L, T = timeline(t);
    renderer.setSize(w, h, false);
    const pos = (a, b, v) => [lerp(a[0], b[0], v), lerp(a[1], b[1], v)];
    const P = { f: pos(L.f0, L.f1, T.move), c: pos(L.c0, L.c1, T.move), m: L.m1, ax0: L.ax0, ax1: L.ax1 };
    U.uRes.value.set(w, h); U.uS.value = L.s; U.uF.value.set(...P.f); U.uC.value.set(...P.c); U.uM.value.set(...P.m);
    U.uT.value = t; U.uAmp.value = T.amp; U.uGrow.value = T.grow; U.uLevel.value = T.level; U.uPool.value = T.pool;
    U.uSweep.value = T.sweep; U.uSweepOn.value = T.sweepOn; U.uTwin.value = T.twin; U.uPulse.value = T.pulse;
    drawHud(w, h, L, T, P);
    renderer.render(scene, camera);
  }
  return { render, dispose() { quad.dispose(); mat.dispose(); hudMat.dispose(); tex.dispose(); cellTex.dispose(); renderer.dispose(); } };
}
