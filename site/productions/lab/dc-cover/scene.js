// The cover and hook of the data-centres film 2 (beat 0, 5 s). Frame 0 is the cover and is held unchanged to 0.5 s:
// 257 houses, one for every 10,000 of Scotland's 2.57 million households. 254 are dark outlines; 3 are still lit.
// Their light has drained along faint feeders into one thick power line that runs down the middle of the field into
// one planned campus of eight low buildings ("1 GW"). From 0.5 s the line's glow pulses down into the campus and the
// three lit houses flicker faintly; by 5 s the frame is back to its cover. The count drawn equals the figure.
// render(t) is a pure function of t. WebGL through the THREE passed in: one full-frame shader draws the ground, the
// houses (one per grid cell, read from a small data texture built from the list of 257), the feeders, the line and the
// campus; a 2D canvas on a second quad carries the type and the meter. A lab scene component (see ../harness.js).
// Apache-2.0. By the studio's scene-smith for c.productions-datacentres.
export const meta = {
  id: 'dc-cover',
  title: 'Cover: one campus, every home in Scotland',
  beat: 'Beat 0 of film 2, the cover and hook. One planned 1 GW data-centre campus in Scotland, running flat out, could use as much electricity as all of Scotland\'s homes: 257 houses (each 10,000 homes), 254 dimmed to outline, their glow drained down one power line into a campus of eight buildings.',
  seconds: 5,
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
const FLAT_OUT_TWH = 1 * 8760 / 1000, HOMES_TWH = 8.8; // 1 GW for a year; domestic electricity 2024
const HOUSEHOLDS_2024 = 2.55e6;                        // NRS 2024, the year of the 8.8 TWh
const HOMES_FLAT_OUT = FLAT_OUT_TWH / (HOMES_TWH / HOUSEHOLDS_2024); // about 2.54 million average homes (fact-check.md)
const DIM = Math.round(HOMES_FLAT_OUT / PER_HOUSE);    // 254 of the 257 go dark
const LIT = 3;

// ---- The field, in picture units (1 unit = 1 px in portrait). Origin: the aisle's centre at the field's top. ----
// A uniform grid of 25 columns (c = -12..12, pitch 32) and 11 rows (pitch 31), drawn at FS. Column 0 is the aisle the
// power line runs down; only the top cell of the aisle holds a house. Rows 0 to 9 are full on both sides (12 + 12), the
// last row is 8 + 8 hugging the aisle, so the field tapers into the line: 25 + 9 x 24 + 16 = 257.
const PX = 32, PY = 31, COLS = 25, ROWS = 11, HALF = 12;
const FS = 26 / 32;                                    // the field is drawn at this scale: a 26 px pitch, houses about 21 px
const LIT_AT = [[2, -9], [4, 8], [7, -4]];            // (row, column) of the three still lit
const houses = [];
for (let r = 0; r < ROWS; r++) for (let c = -HALF; c <= HALF; c++) {
  const inAisle = c === 0, last = r === ROWS - 1;
  if (inAisle && r !== 0) continue;
  if (last && Math.abs(c) > 8) continue;
  houses.push({ r, c, lit: LIT_AT.some(([a, b]) => a === r && b === c) });
}
const nLit = houses.filter((h) => h.lit).length, nDim = houses.length - nLit;
if (houses.length !== 257 || TOTAL !== 257 || nLit !== LIT || nDim !== 254 || DIM !== nDim) throw new Error(`count: ${houses.length} drawn (${nDim} dim, ${nLit} lit), figure ${TOTAL}`);
export const numbers = { TOTAL, DRAWN: houses.length, DIM: nDim, LIT: nLit, SHARE: FLAT_OUT_TWH / HOMES_TWH, DIM_BY_SHARE: DIM };

// The campus (unscaled): eight blocks 64 x 42 touching in two rows of four, inside one site boundary; the line meets its top.
const FIELD_H = (ROWS - 1) * PY + 27;                   // 399
const CB = { x0: -128, x1: 128, y0: FIELD_H * FS + 20, bw: 64, bh: 40, roof: 9 }; CB.y1 = CB.y0 + 2 * CB.bh;
const SITE = { x0: CB.x0 - 12, x1: CB.x1 + 12, y0: CB.y0 - 12, y1: CB.y1 + 12 };

// ---- Colours ----
const NAVY0 = '#0b1420', NAVY1 = '#12263a', INK = '#f4f1e8', AMBER = '#ffc857', SLATE = '#33496a';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const HEAD = [[['One', AMBER], [' campus could', INK]], [['use Scotland\u2019s', INK]], [['household electricity.', INK]]]; // both sizes
const QUAL = 'A planned 1 GW data-centre campus, flat out.';   // one line; "electricity, not heat" is in the voice and on the page
const LABEL = 'Drawn by code · voice made by AI · sources on the page';

// ---- Layouts (screen px). pic: where the picture origin lands and its scale. ----
const LAY = {
  P: { label: [18, 200, 26, 24], head: { x: 24, base: 334, size: 60, lead: 64, maxW: 672 }, pic: { x: 360, y: 480, s: 1 },
    legend: { size: 28, gap: 14 }, qual: { x: 360, base: 944, size: 32, maxW: 680 } },
  L: { label: [352, 78, 20], head: { x: 352, base: 140, size: 44, lead: 47, maxW: 576 }, pic: { x: 640, y: 254, s: 0.56 },
    legend: { size: 20, gap: 10 }, qual: { x: 640, base: 516, size: 26, maxW: 576 } },
};

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (v) => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };
function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let z = Math.imul(seed ^ (seed >>> 15), 1 | seed); z = (z + Math.imul(z ^ (z >>> 7), 61 | z)) ^ z; return ((z ^ (z >>> 14)) >>> 0) / 4294967296; }; }
const rnd = prng(257);
const FLICK = LIT_AT.map(() => [0, 1, 2].map(() => [2 + rnd() * 5, rnd() * 6.283])); // three sines per lit house

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor(NAVY0, 1);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene(), quad = new THREE.PlaneGeometry(2, 2);
  const v3 = (hex) => new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));

  // one texel per grid cell: r = 1 for a dim house, 2 for a lit one (scaled to 0..255)
  const cells = new Uint8Array(COLS * ROWS * 4);
  for (const h of houses) { const i = (h.r * COLS + h.c + HALF) * 4; cells[i] = h.lit ? 255 : 128; cells[i + 3] = 255; }
  const cellTex = new THREE.DataTexture(cells, COLS, ROWS, THREE.RGBAFormat); cellTex.magFilter = cellTex.minFilter = THREE.NearestFilter; cellTex.needsUpdate = true;

  const U = { uRes: { value: new THREE.Vector2(720, 1280) }, uO: { value: new THREE.Vector2(360, 432) }, uS: { value: 1 },
    uCells: { value: cellTex }, uPulse: { value: -1 }, uAmp: { value: 0 }, uFlick: { value: new THREE.Vector3(1, 1, 1) },
    uLit: { value: houses.filter((h) => h.lit).map((h) => new THREE.Vector2(h.c * PX * FS, (h.r * PY + 17) * FS)) },
    uNavy0: { value: v3(NAVY0) }, uNavy1: { value: v3(NAVY1) }, uInk: { value: v3(INK) }, uAmber: { value: v3(AMBER) }, uSlate: { value: v3(SLATE) } };
  const f = (n) => n.toFixed(1);
  const mat = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float;
uniform vec2 uRes, uO; uniform float uS, uPulse, uAmp; uniform sampler2D uCells; uniform vec3 uFlick; uniform vec2 uLit[3];
uniform vec3 uNavy0, uNavy1, uInk, uAmber, uSlate;
const float PX = ${f(PX)}, PY = ${f(PY)}, FH = ${f(FIELD_H)}, FS = ${FS.toFixed(5)};
const vec4 CB = vec4(${f(CB.x0)}, ${f(CB.y0)}, ${f(CB.x1)}, ${f(CB.y1)});
const vec4 SITE = vec4(${f(SITE.x0)}, ${f(SITE.y0)}, ${f(SITE.x1)}, ${f(SITE.y1)});
float cross2(vec2 a, vec2 b) { return a.x * b.y - a.y * b.x; }
// signed distance to the house pentagon (local units, apex at the origin, 26 wide, 27 tall)
float sdHouse(vec2 p) {
  vec2 v[5]; v[0] = vec2(-13.0, 27.0); v[1] = vec2(13.0, 27.0); v[2] = vec2(13.0, 12.0); v[3] = vec2(0.0, 0.0); v[4] = vec2(-13.0, 12.0);
  float d = dot(p - v[0], p - v[0]), s = 1.0;
  for (int i = 0; i < 5; i++) { vec2 a = v[i], b = v[i == 4 ? 0 : i + 1], e = b - a, w = p - a;
    vec2 q = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0); d = min(d, dot(q, q));
    bvec3 c = bvec3(p.y >= a.y, p.y < b.y, e.x * w.y > e.y * w.x); if (all(c) || all(not(c))) s = -s; }
  return s * sqrt(d);
}
float sdBox(vec2 p, vec4 r) { vec2 c = (r.xy + r.zw) * 0.5, h = (r.zw - r.xy) * 0.5, d = abs(p - c) - h; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float px(float d) { return d * uS; } // picture units to screen px
float pxF(float d) { return d * uS * FS; } // field units to screen px
float line(float dpx, float w) { return clamp(w * 0.5 + 0.5 - abs(dpx), 0.0, 1.0); }
void main() {
  vec2 fp = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 p = (fp - uO) / uS;                      // picture units
  vec2 q = p / FS;                              // field units
  float gy = clamp(fp.y / uRes.y, 0.0, 1.0);
  vec3 col = mix(uNavy0, uNavy1, smoothstep(0.0, 1.0, gy));
  float vig = length((fp / uRes - 0.5) * vec2(1.0, 0.8)); col *= 1.0 - 0.25 * smoothstep(0.35, 0.85, vig);

  // the power line: from under the top house of the aisle down to the campus roof, brighter as it gathers
  float ly0 = 27.0 * FS, ly1 = CB.y + ${f(CB.bh)};
  float u = clamp((p.y - ly0) / (ly1 - ly0), 0.0, 1.0);
  float dl = length(vec2(p.x, p.y - clamp(p.y, ly0, ly1)));
  float gather = 0.55 + 0.45 * u;
  float pulse = uAmp * exp(-pow((u - uPulse) / 0.07, 2.0)) * step(-0.2, uPulse) * step(p.y, ly1 + 2.0);
  float glow = (0.26 * exp(-px(dl) / 16.0) + 0.14 * exp(-px(dl) / 60.0)) * (gather + 1.6 * pulse);

  // the feeders: one in every gap between rows, from the field's edge to the line, brighter towards the line
  float glowF = 0.0;
  if (q.y > 26.0 && q.y < FH + 2.0) {
    float k = floor((q.y - 27.0) / PY), yy = 27.0 + 2.0 + k * PY;
    float reach = (k >= ${ROWS - 2}.0) ? 8.0 * PX + 13.0 : ${HALF}.0 * PX + 13.0;
    float ax = abs(q.x);
    if (ax < reach) { float near = 1.0 - ax / reach, dy = pxF(abs(q.y - yy));
      float a = (0.05 + 0.8 * near * near * near) * (0.75 + 0.25 * k / ${ROWS - 1}.0);
      float ru = (yy * FS - ly0) / (ly1 - ly0), dist = (ru - uPulse) * 700.0;
      float glint = uAmp * step(0.0, dist) * exp(-pow((ax - dist) / 22.0, 2.0)) * exp(-dist / 260.0) * 1.6;
      glowF = (a + glint) * (line(dy, 1.2) * 0.6 + 0.4 * exp(-dy / 3.0)); }
  }

  // the campus: halo, slate blocks with ink outlines, a lighter roof edge, a warm seam where the line feeds it
  float dc = sdBox(p, CB);
  float arrive = uAmp * exp(-pow((uPulse - 1.08) / 0.09, 2.0));
  glow += (0.20 + 0.25 * arrive) * exp(-max(px(dc), 0.0) / 30.0) + 0.08 * exp(-max(px(dc), 0.0) / 110.0);
  col += uAmber * (glow + glowF);
  col += uAmber * line(px(abs(p.x)), 6.0 * uS + 1.0) * step(ly0, p.y) * step(p.y, ly1) * (0.75 + 0.25 * u + 0.6 * pulse);  // the core
  col = mix(col, uInk, 0.55 * line(px(sdBox(p, SITE)), 1.0));
  if (dc < 0.0) {
    float ly = mod(p.y - CB.y, ${f(CB.bh)});
    float face = ly / ${f(CB.bh)};
    col = (ly < ${f(CB.roof)}) ? mix(uSlate * 1.55, uSlate * 1.35, ly / ${f(CB.roof)}) : mix(uSlate * 1.08, uSlate * 0.92, face);
    col = mix(col, uAmber, 0.16 + 0.10 * arrive);   // the slate warmed by what has pooled here
    col = mix(col, uInk, 0.5 * line(px(ly - ${f(CB.roof)}), 1.0));
    float bx = mod(p.x - CB.x, ${f(CB.bw)}), wk = floor((bx - 8.0) / 10.0), wx = bx - 8.0 - wk * 10.0;
    float wrow = (ly > 15.0 && ly < 21.0) || (ly > 28.0 && ly < 34.0) ? 1.0 : 0.0;
    float lit = wrow * step(0.0, wk) * step(wk, 4.0) * step(wx, 6.0);
    col = mix(col, mix(uAmber, vec3(1.0, 0.94, 0.78), 0.25 + 0.5 * arrive), lit * 0.95);

  }
  // ink outlines of all eight blocks (2 px)
  { vec2 b = (p - CB.xy) / vec2(${f(CB.bw)}, ${f(CB.bh)}); vec2 g = abs(fract(b + 0.5) - 0.5) * vec2(${f(CB.bw)}, ${f(CB.bh)});
    float inside = step(-1.0 / uS, -dc);
    float e = min(px(g.x), px(g.y)); col = mix(col, uInk, 0.92 * inside * clamp(1.5 - e, 0.0, 1.0));
    // the seam where the line feeds the campus, lit along its length; a pulse arriving runs out along it
    float sx = abs(p.x) / ${f(CB.x1)};
    float run = uAmp * exp(-pow((sx - (uPulse - 1.0) * 5.0) / 0.25, 2.0)) * step(1.0, uPulse);
    float seam = line(px(p.y - (CB.y + ${f(CB.bh)})), 3.0 * uS + 0.5) * step(abs(p.x), ${f(CB.x1)});
    col = mix(col, mix(uAmber, vec3(1.0, 0.95, 0.8), run), clamp(seam * (0.9 - 0.35 * sx + run), 0.0, 1.0));
    col += uAmber * (0.25 + 0.6 * run) * exp(-px(abs(p.y - (CB.y + ${f(CB.bh)}))) / 5.0) * inside * (1.0 - 0.5 * sx); }
  col = mix(col, uAmber, line(px(abs(p.x)), 6.0 * uS + 1.0) * step(CB.y - 1.0, p.y) * step(p.y, ly1));   // the core, down the join

  // the houses: the one in this fragment's grid cell
  float c = floor(q.x / PX + 0.5), r = floor(q.y / PY);
  if (r >= 0.0 && r < ${ROWS}.0 && abs(c) <= ${HALF}.0) {
    float kind = texture2D(uCells, vec2((c + ${HALF}.0 + 0.5) / ${COLS}.0, (r + 0.5) / ${ROWS}.0)).r;
    vec2 lp = q - vec2(c * PX, r * PY);
    float d = sdHouse(lp), dpx = pxF(d);
    if (kind > 0.3 && kind < 0.75) { col = mix(col, uAmber, 0.40 * line(dpx, 1.3)); }   // dimmed: an amber outline at about 40%
    else if (kind > 0.75) {
      float fl = (c < -5.0) ? uFlick.x : (c > 0.0 ? uFlick.y : uFlick.z);
      float inside = clamp(0.5 - dpx, 0.0, 1.0);
      col = mix(col, mix(uAmber * 0.55, uAmber * 0.8, smoothstep(27.0, 10.0, lp.y)) * fl, inside);
      // two warm windows and a door
      float win = max(step(sdBox(lp, vec4(-8.0, 14.0, -3.0, 19.0)), 0.0), step(sdBox(lp, vec4(3.0, 14.0, 8.0, 19.0)), 0.0));
      win = max(win, step(sdBox(lp, vec4(-2.0, 20.0, 2.0, 27.0)), 0.0) * 0.6);
      col = mix(col, vec3(1.0, 0.93, 0.74) * fl, win * inside);
      col = mix(col, uAmber, line(dpx, 1.8));
    }
  }
  // halos of the three still lit
  for (int i = 0; i < 3; i++) { float dd = px(length(p - uLit[i])); float fl = i == 0 ? uFlick.x : (i == 1 ? uFlick.y : uFlick.z);
    col += uAmber * 0.20 * fl * exp(-dd / 18.0); }
  gl_FragColor = vec4(col, 1.0);
}` });
  const bg = new THREE.Mesh(quad, mat); bg.frustumCulled = false; bg.renderOrder = 0; scene.add(bg);

  // flat type and the meter, drawn once per frame size
  const hud = document.createElement('canvas'), g = hud.getContext('2d'), tex = new THREE.CanvasTexture(hud);
  tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.generateMipmaps = false;
  const hudMat = new THREE.ShaderMaterial({ uniforms: { map: { value: tex } }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = texture2D(map, vUv); }' });
  const hudMesh = new THREE.Mesh(quad, hudMat); hudMesh.frustumCulled = false; hudMesh.renderOrder = 1; scene.add(hudMesh);

  let size = '';
  function drawHud(w, h, L) {
    hud.width = w; hud.height = h; g.clearRect(0, 0, w, h); g.textBaseline = 'alphabetic';
    const P = L.pic, X = (x) => P.x + x * P.s, Y = (y) => P.y + y * P.s;
    // label
    let lfs = L.label[2]; g.font = `400 ${lfs}px ${FONT}`; const lw = g.measureText(LABEL).width, room = (h >= w ? w : 576) - 2 * (h >= w ? L.label[0] : 0);
    if (lw > room) { lfs = Math.max(L.label[3] || 0, Math.floor(lfs * room / lw * 10) / 10); g.font = `400 ${lfs}px ${FONT}`; }
    g.fillStyle = 'rgba(244,241,232,0.7)'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText(LABEL, L.label[0], L.label[1]);
    // headline, fitted to its width
    const H = L.head, lines = HEAD; g.textBaseline = 'alphabetic';
    let fs = H.size; g.font = `700 ${fs}px ${FONT}`;
    const widest = Math.max(...lines.map((ln) => ln.reduce((a, [s]) => a + g.measureText(s).width, 0)));
    if (widest > H.maxW) fs = Math.floor(fs * H.maxW / widest); g.font = `700 ${fs}px ${FONT}`;
    lines.forEach((ln, i) => { let x = H.x; for (const [s, c] of ln) { g.fillStyle = c; g.fillText(s, x, H.base + i * H.lead * fs / H.size); x += g.measureText(s).width; } });
    // the meter on the campus face: a dark plate across the lower row, "1 GW", a gauge with its needle at the stop (flat out)
    const mw = 116 * P.s, mh = 28 * P.s, mx = X(0) - mw / 2, my = Y(CB.y0 + CB.bh + CB.roof + 2);
    g.fillStyle = NAVY0; g.strokeStyle = INK; g.lineWidth = Math.max(1, 1.5 * P.s); g.beginPath(); g.roundRect(mx, my, mw, mh, 4 * P.s); g.fill(); g.stroke();
    const gx = mx + 19 * P.s, gy = my + 21 * P.s, gr = 11 * P.s;
    g.beginPath(); g.arc(gx, gy, gr, Math.PI, 2 * Math.PI); g.strokeStyle = 'rgba(244,241,232,0.8)'; g.lineWidth = Math.max(1, 1.5 * P.s); g.stroke();
    g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx + gr * 0.95 * Math.cos(-0.12), gy - gr * 0.95 * Math.sin(0.12)); g.strokeStyle = AMBER; g.lineWidth = Math.max(1.5, 2.5 * P.s); g.stroke();
    g.font = `700 ${Math.round(24 * P.s)}px ${FONT}`; g.fillStyle = AMBER; g.textAlign = 'left'; g.fillText('1 GW', mx + 38 * P.s, my + 22.5 * P.s);
    // legend, two short lines each side of the campus: "each [house] = 10,000 homes" and "lit [house] = what's left".
    // The house shapes are drawn (an amber outline; a filled amber one), not a font glyph.
    const lg = L.legend, sz = lg.size, hs = sz * 0.78 / 27, iw = 26 * hs, sp = sz * 0.28;
    g.font = `400 ${sz}px ${FONT}`; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    const runW = (runs) => runs.reduce((a, r) => a + (typeof r === 'string' ? g.measureText(r).width : iw + 2 * sp), 0);
    const runs = (items, x, base, right) => {
      let cx = right ? x - runW(items) : x;
      for (const r of items) {
        if (typeof r === 'string') { g.fillStyle = INK; g.fillText(r, cx, base); cx += g.measureText(r).width; continue; }
        const hx = cx + sp + iw / 2, hy = base - 27 * hs; g.beginPath();
        [[-13, 27], [13, 27], [13, 12], [0, 0], [-13, 12]].forEach(([a, b], i) => (i ? g.lineTo(hx + a * hs, hy + b * hs) : g.moveTo(hx + a * hs, hy + b * hs))); g.closePath();
        if (r.lit) { g.fillStyle = AMBER; g.fill(); } else { g.strokeStyle = AMBER; g.lineWidth = Math.max(1.5, sz / 14); g.stroke(); }
        cx += iw + 2 * sp;
      }
    };
    const cy = Y((SITE.y0 + SITE.y1) / 2), b1 = cy - 0.12 * sz, b2 = b1 + 1.25 * sz;
    runs(['each', { lit: false }, '='], X(SITE.x0) - lg.gap, b1, true); runs(['10,000 homes'], X(SITE.x0) - lg.gap, b2, true);
    runs(['lit', { lit: true }, '='], X(SITE.x1) + lg.gap, b1, false); runs(['what\u2019s left'], X(SITE.x1) + lg.gap, b2, false);
    // qualifier
    const Q = L.qual; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.font = `600 ${Q.size}px ${FONT}`; g.fillStyle = INK; g.letterSpacing = '0px';
    const qw = g.measureText(QUAL).width; if (qw > Q.maxW) g.letterSpacing = `${-Math.min(0.6, (qw - Q.maxW) / QUAL.length).toFixed(2)}px`; // tighten a touch, never shrink
    g.fillText(QUAL, Q.x, Q.base); g.letterSpacing = '0px';
    tex.needsUpdate = true;
  }

  function render(time, w, h) {
    const t = reduced ? 0 : clamp(time, 0, meta.seconds), L = h >= w ? LAY.P : LAY.L;
    if (`${w}x${h}` !== size) { size = `${w}x${h}`; renderer.setSize(w, h, false); drawHud(w, h, L); }
    U.uRes.value.set(w, h); U.uO.value.set(L.pic.x, L.pic.y); U.uS.value = L.pic.s;
    // motion after the held cover: in from 0.5 s, out by 4.8 s, so the last frame is the cover again
    const amp = smooth((t - 0.5) / 0.5) * (1 - smooth((t - 4.1) / 0.7));
    const ph = (t - 0.5) / 1.15; U.uPulse.value = t < 0.5 ? -1 : (ph - Math.floor(ph)) * 1.3 - 0.05; U.uAmp.value = amp;
    const fl = FLICK.map((sines) => 1 - amp * 0.09 * (1.5 + sines.reduce((a, [fq, p0]) => a + Math.sin(t * fq + p0), 0)) / 4.5);
    U.uFlick.value.set(fl[0], fl[1], fl[2]);
    renderer.render(scene, camera);
  }
  return { render, dispose() { quad.dispose(); mat.dispose(); hudMat.dispose(); tex.dispose(); cellTex.dispose(); renderer.dispose(); } };
}
