// The cover and hook of the data-centres film 2 (beat 0, 5 s). Frame 0 is the cover and is held unchanged to 0.5 s.
// A comparison of equal size, not a transfer: 257 lit houses, one for every 10,000 of Scotland's 2.57 million
// households, and under them, after a large amber "≈", one planned campus of eight low buildings ("1 GW") with its own
// glow and its own short power line coming up from the grid below. Flat out, 1 GW for a year is 8.76 TWh, 99.5% of the
// 8.8 TWh Scotland's homes used in 2024: all these homes ≈ this one campus. Nothing flows between them.
// From 0.5 s the campus's glow and meter pulse gently and the house windows flicker faintly; by 5 s the frame is back to
// its cover. The count drawn equals the figure, and every house is lit.
// render(t) is a pure function of t. WebGL through the THREE passed in: one full-frame shader draws the ground, the
// houses (one per grid cell, read from a small data texture built from the list of 257) and the campus; a 2D canvas on a
// second quad carries the type, the "≈", the bracket and the meter. A lab scene component (see ../harness.js).
// Apache-2.0. By the studio's scene-smith for c.productions-datacentres.
export const meta = {
  id: 'dc-cover-2',
  title: 'Cover: one campus, all of Scotland\'s homes',
  beat: 'Beat 0 of film 2, the cover and hook. One planned 1 GW data-centre campus in Scotland, running flat out, could use as much electricity as all of Scotland\'s homes: 257 lit houses (each 10,000 homes) ≈ one campus of eight buildings, each with its own supply.',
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
const FLAT_OUT_TWH = 1 * 8760 / 1000, HOMES_TWH = 8.8; // 1 GW for a year; Scotland's domestic electricity, 2024
const SHARE = FLAT_OUT_TWH / HOMES_TWH;                // 0.995: what the "≈" claims
if (Math.abs(SHARE - 1) > 0.01) throw new Error(`"≈" needs equal size; the share is ${SHARE}`);

// ---- The field, in field units (drawn at FS). Origin: the field's top centre. ----
// A uniform grid of 29 columns (c = -14..14, pitch 32) and 9 rows (pitch 31): eight full rows of 29 and, centred under
// them, a last row of 25. 232 + 25 = 257, every one lit.
const PX = 32, PY = 31, COLS = 29, ROWS = 9, HALF = 14, LAST = 12;
const FS = 22 / 32;                                    // a 22 px pitch at 720 wide; houses about 18 px
const houses = [];
for (let r = 0; r < ROWS; r++) for (let c = -HALF; c <= HALF; c++) {
  if (r === ROWS - 1 && Math.abs(c) > LAST) continue;
  houses.push({ r, c, lit: true });
}
const nLit = houses.filter((h) => h.lit).length;
if (houses.length !== 257 || TOTAL !== 257 || nLit !== 257) throw new Error(`count: ${houses.length} drawn, ${nLit} lit, figure ${TOTAL}`);
export const numbers = { TOTAL, DRAWN: houses.length, LIT: nLit, SHARE };

// ---- The picture, in picture units (1 unit = 1 px in portrait), origin at the field's top centre ----
const FIELD_H = ((ROWS - 1) * PY + 27) * FS;           // about 189
const FIELD_W = (HALF * PX + 13) * FS;                 // half the field's width, about 317
const BRACKET = FIELD_H + 5;                           // a thin bracket under the field
const APPROX = FIELD_H + 31;                           // the centre of the "≈"
const CB = { x0: -100, x1: 100, y0: FIELD_H + 65, bw: 50, bh: 36, roof: 8 }; CB.y1 = CB.y0 + 2 * CB.bh;
const SITE = { x0: CB.x0 - 12, x1: CB.x1 + 12, y0: CB.y0 - 12, y1: CB.y1 + 12 };
const POOL = CB.y1 + 19;                               // the campus's own glow: a pool as wide as the field, at its foot
const FEED = { x: 0, y0: CB.y1, y1: SITE.y1 + 22 };    // the campus's own supply, up from the grid below

// ---- Colours and type ----
const NAVY0 = '#0b1420', NAVY1 = '#12263a', INK = '#f4f1e8', AMBER = '#ffc857', SLATE = '#33496a';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const HEAD = [[['One', AMBER], [' campus could', INK]], [['use Scotland’s', INK]], [['household electricity.', INK]]];
const QUAL = 'A planned 1 GW data-centre campus, flat out.';
const LABEL = 'Drawn by code · voice made by AI · sources on the page';

// ---- Layouts (screen px). pic: where the picture origin lands and its scale. ----
const LAY = {
  P: { label: [18, 200, 26, 24], head: { x: 24, base: 344, size: 60, lead: 64, maxW: 672 }, pic: { x: 360, y: 500, s: 1 },
    approx: 84, legend: { size: 30, gap: 12 }, qual: { x: 360, base: 896, size: 32, maxW: 680 } },
  // 16:9: the headline on the left, the picture on the right, the qualifier under the picture; the label line at the top,
  // as in the other landscape scenes; the picture as large as the right half's width allows (x 650 to 1268), its labels and the qualifier at 26 px,, centred
  // in y 112 to 460 with the qualifier under it, everything above y 510, so the words band (about y 530 to 660) stays clear
  L: { label: [40, 26, 22, 22], head: { x: 64, base: 224, size: 56, lead: 64, maxW: 568 }, pic: { x: 952, y: 112, s: 0.95 },
    approx: 80, legend: { size: 26, gap: 9, right: 1268 }, qual: { x: 952, base: 506, size: 26, maxW: 600 } },
};

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (v) => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor(NAVY0, 1);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene(), quad = new THREE.PlaneGeometry(2, 2);
  const v3 = (hex) => new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));

  // one texel per grid cell: r = 255 for a lit house; g = a fixed per-house phase for the window flicker (seeded hash)
  const cells = new Uint8Array(COLS * ROWS * 4);
  for (const h of houses) { const i = (h.r * COLS + h.c + HALF) * 4, k = h.r * COLS + h.c + HALF;
    cells[i] = h.lit ? 255 : 0; cells[i + 1] = (Math.imul(k + 1, 2654435761) >>> 24) & 255; cells[i + 3] = 255; }
  const cellTex = new THREE.DataTexture(cells, COLS, ROWS, THREE.RGBAFormat); cellTex.magFilter = cellTex.minFilter = THREE.NearestFilter; cellTex.needsUpdate = true;

  const U = { uRes: { value: new THREE.Vector2(720, 1280) }, uO: { value: new THREE.Vector2(360, 524) }, uS: { value: 1 },
    uCells: { value: cellTex }, uT: { value: 0 }, uAmp: { value: 0 }, uBeat: { value: 0 },
    uNavy0: { value: v3(NAVY0) }, uNavy1: { value: v3(NAVY1) }, uInk: { value: v3(INK) }, uAmber: { value: v3(AMBER) }, uSlate: { value: v3(SLATE) } };
  const f = (n) => n.toFixed(2);
  const mat = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float;
uniform vec2 uRes, uO; uniform float uS, uT, uAmp, uBeat; uniform sampler2D uCells;
uniform vec3 uNavy0, uNavy1, uInk, uAmber, uSlate;
const float PX = ${f(PX)}, PY = ${f(PY)}, FS = ${FS.toFixed(5)}, FH = ${f(FIELD_H)};
const vec4 CB = vec4(${f(CB.x0)}, ${f(CB.y0)}, ${f(CB.x1)}, ${f(CB.y1)});
const vec4 SITE = vec4(${f(SITE.x0)}, ${f(SITE.y0)}, ${f(SITE.x1)}, ${f(SITE.y1)});
// signed distance to the house pentagon (field units, apex at the origin, 26 wide, 27 tall)
float sdHouse(vec2 p) {
  vec2 v[5]; v[0] = vec2(-13.0, 27.0); v[1] = vec2(13.0, 27.0); v[2] = vec2(13.0, 12.0); v[3] = vec2(0.0, 0.0); v[4] = vec2(-13.0, 12.0);
  float d = dot(p - v[0], p - v[0]), s = 1.0;
  for (int i = 0; i < 5; i++) { vec2 a = v[i], b = v[i == 4 ? 0 : i + 1], e = b - a, w = p - a;
    vec2 q = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0); d = min(d, dot(q, q));
    bvec3 c = bvec3(p.y >= a.y, p.y < b.y, e.x * w.y > e.y * w.x); if (all(c) || all(not(c))) s = -s; }
  return s * sqrt(d);
}
float sdBox(vec2 p, vec4 r) { vec2 c = (r.xy + r.zw) * 0.5, h = (r.zw - r.xy) * 0.5, d = abs(p - c) - h; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float px(float d) { return d * uS; }
float pxF(float d) { return d * uS * FS; }
float line(float dpx, float w) { return clamp(w * 0.5 + 0.5 - abs(dpx), 0.0, 1.0); }
void main() {
  vec2 fp = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 p = (fp - uO) / uS, q = p / FS;
  vec3 col = mix(uNavy0, uNavy1, smoothstep(0.0, 1.0, clamp(fp.y / uRes.y, 0.0, 1.0)));
  float vig = length((fp / uRes - 0.5) * vec2(1.0, 0.8)); col *= 1.0 - 0.25 * smoothstep(0.35, 0.85, vig);

  // a calm warm haze over the field, so 257 lit homes read as one lit place
  float dfield = sdBox(p, vec4(-${f(FIELD_W)}, 0.0, ${f(FIELD_W)}, FH));
  col += uAmber * 0.07 * exp(-max(px(dfield), 0.0) / 40.0);
  // the campus's own glow, as wide as the field: a soft pool at its foot, so two equal amounts sit one above the other
  float poolX = 1.0 - smoothstep(${f(FIELD_W - 18)}, ${f(FIELD_W + 4)}, abs(p.x));
  float sy = abs(p.y - ${f(POOL)}), sEdge = 1.0 - smoothstep(5.0, 7.0, sy);                    // 12 units tall
  float halo = exp(-max(sy - 6.0, 0.0) / 10.0) * 0.30 + exp(-max(sy - 6.0, 0.0) / 28.0) * 0.07;
  col += uAmber * poolX * halo * (1.0 + 0.4 * uBeat);
  col = mix(col, uAmber * (0.78 + 0.12 * uBeat), poolX * sEdge * 0.9);

  // the campus: its own glow (pulsing gently), slate blocks warmed, lit windows, ink outlines, a lit seam
  float dc = sdBox(p, CB), glowK = 1.0 + 0.45 * uBeat;
  col += uAmber * glowK * (0.20 * exp(-max(px(dc), 0.0) / 30.0) + 0.08 * exp(-max(px(dc), 0.0) / 110.0));
  // its supply: a short thick line up from the grid below, fading out downwards
  float fy = clamp((p.y - ${f(FEED.y0)}) / ${f(FEED.y1 - FEED.y0)}, 0.0, 1.0), fade = 1.0 - smoothstep(0.55, 1.0, fy);
  float inFeed = step(${f(FEED.y0)}, p.y) * step(p.y, ${f(FEED.y1)});
  col += uAmber * fade * inFeed * (0.25 * exp(-px(abs(p.x)) / 10.0)) * glowK;
  col = mix(col, uAmber, fade * inFeed * line(px(abs(p.x)), 6.0 * uS + 1.0));
  col = mix(col, uInk, 0.55 * line(px(sdBox(p, SITE)), 1.0));
  if (dc < 0.0) {
    float ly = mod(p.y - CB.y, ${f(CB.bh)}), face = ly / ${f(CB.bh)};
    col = (ly < ${f(CB.roof)}) ? mix(uSlate * 1.55, uSlate * 1.35, ly / ${f(CB.roof)}) : mix(uSlate * 1.08, uSlate * 0.92, face);
    col = mix(col, uAmber, 0.16 + 0.06 * uBeat);
    col = mix(col, uInk, 0.5 * line(px(ly - ${f(CB.roof)}), 1.0));
    float bx = mod(p.x - CB.x, ${f(CB.bw)}), wk = floor((bx - 7.0) / 9.0), wx = bx - 7.0 - wk * 9.0;
    float wrow = (ly > 13.0 && ly < 19.0) || (ly > 25.0 && ly < 31.0) ? 1.0 : 0.0;
    float lit = wrow * step(0.0, wk) * step(wk, 4.0) * step(wx, 5.0);
    col = mix(col, mix(uAmber, vec3(1.0, 0.94, 0.78), 0.25 + 0.3 * uBeat), lit * 0.95);
  }
  { vec2 b = (p - CB.xy) / vec2(${f(CB.bw)}, ${f(CB.bh)}); vec2 g = abs(fract(b + 0.5) - 0.5) * vec2(${f(CB.bw)}, ${f(CB.bh)});
    float inside = step(-1.0 / uS, -dc);
    float e = min(px(g.x), px(g.y)); col = mix(col, uInk, 0.92 * inside * clamp(1.5 - e, 0.0, 1.0));
    float seam = line(px(p.y - (CB.y + ${f(CB.bh)})), 3.0 * uS + 0.5) * step(abs(p.x), ${f(CB.x1)});
    col = mix(col, uAmber, seam * (0.85 + 0.15 * uBeat)); }

  // the houses: the one in this fragment's grid cell, all lit: a warm fill, two lit windows and a door, an amber edge
  float c = floor(q.x / PX + 0.5), r = floor(q.y / PY);
  if (r >= 0.0 && r < ${ROWS}.0 && abs(c) <= ${HALF}.0) {
    vec4 cell = texture2D(uCells, vec2((c + ${HALF}.0 + 0.5) / ${COLS}.0, (r + 0.5) / ${ROWS}.0));
    if (cell.r > 0.5) {
      vec2 lp = q - vec2(c * PX, r * PY);
      float dpx = pxF(sdHouse(lp)), inside = clamp(0.5 - dpx, 0.0, 1.0);
      float fl = 1.0 - uAmp * 0.10 * (0.5 + 0.5 * sin(uT * (2.0 + 3.0 * cell.g) + cell.g * 40.0));
      col = mix(col, uAmber * 0.10 + col * 0.9, inside);                                   // the faintest warmth inside
      float win = clamp(0.5 - pxF(sdBox(lp, vec4(-4.5, 13.5, 4.5, 22.0))), 0.0, 1.0);        // one lit window
      col = mix(col, vec3(1.0, 0.88, 0.55) * fl, win);
      col += uAmber * 0.10 * fl * exp(-pxF(max(sdBox(lp, vec4(-4.5, 13.5, 4.5, 22.0)), 0.0)) / 3.0) * inside;
      col = mix(col, uAmber * 0.95, line(dpx + 0.0, 2.0));                                  // a 2 px amber outline
    }
  }
  gl_FragColor = vec4(col, 1.0);
}` });
  const bg = new THREE.Mesh(quad, mat); bg.frustumCulled = false; bg.renderOrder = 0; scene.add(bg);

  // flat type, the "≈", the bracket and the meter plate, drawn once per frame size; the meter's needle glow is a
  // second, tiny layer redrawn per frame (only it moves on the HUD)
  const hud = document.createElement('canvas'), g = hud.getContext('2d'), tex = new THREE.CanvasTexture(hud);
  tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.generateMipmaps = false;
  const hudMat = new THREE.ShaderMaterial({ uniforms: { map: { value: tex }, uMeter: { value: new THREE.Vector4(0, 0, 0, 0) }, uBeat: U.uBeat, uRes: U.uRes },
    transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `uniform sampler2D map; uniform vec4 uMeter; uniform float uBeat; uniform vec2 uRes; varying vec2 vUv;
      void main() { vec4 c = texture2D(map, vUv); vec2 fp = vec2(vUv.x, 1.0 - vUv.y) * uRes;
        // the meter's "1 GW" brightens with the campus's pulse
        bool inM = fp.x > uMeter.x && fp.x < uMeter.z && fp.y > uMeter.y && fp.y < uMeter.w;
        if (inM && c.r > 0.6 && c.b < 0.6) c.rgb = mix(c.rgb, vec3(1.0, 0.95, 0.8), 0.45 * uBeat);
        gl_FragColor = c; }` });
  const hudMesh = new THREE.Mesh(quad, hudMat); hudMesh.frustumCulled = false; hudMesh.renderOrder = 1; scene.add(hudMesh);
  const house = (hx, hy, hs) => { g.beginPath(); [[-13, 27], [13, 27], [13, 12], [0, 0], [-13, 12]].forEach(([a, b], i) => (i ? g.lineTo(hx + a * hs, hy + b * hs) : g.moveTo(hx + a * hs, hy + b * hs))); g.closePath(); };

  let size = '';
  function drawHud(w, h, L) {
    hud.width = w; hud.height = h; tex.dispose(); /* a new size needs new texture storage: three keeps the first size otherwise, and the 16:9 switch would stretch the old picture */ g.clearRect(0, 0, w, h); g.textBaseline = 'alphabetic';
    const P = L.pic, X = (x) => P.x + x * P.s, Y = (y) => P.y + y * P.s;
    // label, fitted to the width, never under its floor
    let lfs = L.label[2]; g.font = `400 ${lfs}px ${FONT}`; const lw = g.measureText(LABEL).width, room = w - 2 * L.label[0];
    if (lw > room) { lfs = Math.max(L.label[3] || 0, Math.floor(lfs * room / lw * 10) / 10); g.font = `400 ${lfs}px ${FONT}`; }
    g.fillStyle = 'rgba(244,241,232,0.7)'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText(LABEL, L.label[0], L.label[1]);
    // headline, fitted to its width
    const H = L.head; g.textBaseline = 'alphabetic';
    let fs = H.size; g.font = `700 ${fs}px ${FONT}`;
    const widest = Math.max(...HEAD.map((ln) => ln.reduce((a, [s]) => a + g.measureText(s).width, 0)));
    if (widest > H.maxW) fs = Math.floor(fs * H.maxW / widest); g.font = `700 ${fs}px ${FONT}`;
    HEAD.forEach((ln, i) => { let x = H.x; for (const [s, c] of ln) { g.fillStyle = c; g.fillText(s, x, H.base + i * H.lead * fs / H.size); x += g.measureText(s).width; } });
    // a thin bracket under the whole field, its centre tick pointing at the "≈"
    const fw = FIELD_W, by = Y(BRACKET), tick = 6 * P.s;
    g.strokeStyle = 'rgba(255,200,87,0.55)'; g.lineWidth = Math.max(1, 1.5 * P.s); g.beginPath();
    g.moveTo(X(-fw), by - tick); g.lineTo(X(-fw), by); g.lineTo(X(fw), by); g.lineTo(X(fw), by - tick); g.moveTo(X(0), by); g.lineTo(X(0), by + tick); g.stroke();
    // the "≈": all these homes ≈ this one campus
    g.font = `700 ${L.approx}px ${FONT}`; g.fillStyle = AMBER; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('≈', X(0), Y(APPROX));
    // the meter on the campus face: a dark plate across the lower row, "1 GW", a gauge with its needle at the stop (flat out)
    const mw = 98 * P.s, mh = 25 * P.s, mx = X(0) - mw / 2, my = Y(CB.y0 + CB.bh + CB.roof + 1.5);
    g.fillStyle = NAVY0; g.strokeStyle = INK; g.lineWidth = Math.max(1, 1.5 * P.s); g.beginPath(); g.roundRect(mx, my, mw, mh, 4 * P.s); g.fill(); g.stroke();
    const gx = mx + 17 * P.s, gy = my + 19 * P.s, gr = 10 * P.s;
    g.beginPath(); g.arc(gx, gy, gr, Math.PI, 2 * Math.PI); g.strokeStyle = 'rgba(244,241,232,0.8)'; g.lineWidth = Math.max(1, 1.5 * P.s); g.stroke();
    g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx + gr * 0.95 * Math.cos(-0.12), gy - gr * 0.95 * Math.sin(0.12)); g.strokeStyle = AMBER; g.lineWidth = Math.max(1.5, 2.5 * P.s); g.stroke();
    g.font = `700 ${Math.round(22 * P.s)}px ${FONT}`; g.fillStyle = AMBER; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText('1 GW', mx + 33 * P.s, my + 20.5 * P.s);
    hudMat.uniforms.uMeter.value.set(mx, my, mx + mw, my + mh);
    // legends, two short lines each side of the campus: "each [house] = 10,000 homes" and "campus, flat out ≈ all homes"
    const lg = L.legend, sz = lg.size, hs = sz * 0.78 / 27, iw = 26 * hs, sp = sz * 0.28;
    g.font = `400 ${sz}px ${FONT}`; g.textAlign = 'left';
    const runW = (runs) => runs.reduce((a, r) => a + (typeof r === 'string' ? g.measureText(r).width : iw + 2 * sp), 0);
    const runs = (items, x, base, right) => {
      let cx = right ? x - runW(items) : x;
      for (const r of items) {
        if (typeof r === 'string') { g.fillStyle = INK; g.fillText(r, cx, base); cx += g.measureText(r).width; continue; }
        const ix = cx + sp + iw / 2, iy = base - 27 * hs; house(ix, iy, hs); g.strokeStyle = AMBER; g.lineWidth = 2; g.stroke();
        g.fillStyle = '#ffe08c'; g.fillRect(ix - 4.5 * hs, iy + 13.5 * hs, 9 * hs, 8.5 * hs);   // the same one lit window
        cx += iw + 2 * sp;
      }
    };
    const cy = Y((SITE.y0 + SITE.y1) / 2), b1 = cy - 0.12 * sz, b2 = b1 + 1.25 * sz;
    runs(['each', {}, '='], X(SITE.x0) - lg.gap, b1, true); runs(['10,000 homes'], X(SITE.x0) - lg.gap, b2, true);
    // the hedge goes with the claim: "campus, flat out ≈ all homes"; tightened a touch if it would reach the edge, never shrunk
    const rx = X(SITE.x1) + lg.gap, rMax = h >= w ? w - rx - 18 : L.legend.right - rx, rw = g.measureText('campus, flat out').width;
    if (rw > rMax) g.letterSpacing = `${-Math.min(0.8, (rw - rMax) / 16).toFixed(2)}px`;
    runs(['campus, flat out'], rx, b1, false); runs(['\u2248 all homes'], rx, b2, false); g.letterSpacing = '0px';
    // qualifier, one line; tightened a touch if needed, never shrunk
    const Q = L.qual; g.textAlign = 'center'; g.font = `600 ${Q.size}px ${FONT}`; g.fillStyle = INK; g.letterSpacing = '0px';
    const qw = g.measureText(QUAL).width; if (qw > Q.maxW) g.letterSpacing = `${-Math.min(0.6, (qw - Q.maxW) / QUAL.length).toFixed(2)}px`;
    g.fillText(QUAL, Q.x, Q.base); g.letterSpacing = '0px';
    tex.needsUpdate = true;
  }

  function render(time, w, h) {
    const t = reduced ? 0 : clamp(time, 0, meta.seconds), L = h >= w ? LAY.P : LAY.L;
    if (`${w}x${h}` !== size) { size = `${w}x${h}`; renderer.setSize(w, h, false); drawHud(w, h, L); }
    U.uRes.value.set(w, h); U.uO.value.set(L.pic.x, L.pic.y); U.uS.value = L.pic.s;
    // motion after the held cover: in from 0.5 s, out by 4.8 s, so the last frame is the cover again
    const amp = smooth((t - 0.5) / 0.5) * (1 - smooth((t - 4.1) / 0.7));
    U.uAmp.value = amp; U.uT.value = t;
    U.uBeat.value = amp * (0.5 - 0.5 * Math.cos(2 * Math.PI * Math.max(0, t - 0.5) / 1.6));   // the campus's slow breath
    renderer.render(scene, camera);
  }
  return { render, dispose() { quad.dispose(); mat.dispose(); hudMat.dispose(); tex.dispose(); cellTex.dispose(); renderer.dispose(); } };
}
