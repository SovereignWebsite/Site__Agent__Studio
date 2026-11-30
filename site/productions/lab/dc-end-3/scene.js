// Film 2, beat 7, "End" (8.5 s). Back to the cover's field, without the campus.
// The closing line is ONE constant, CLOSING, below: Dinis Cruz's choice (c2) of 30 Nov 2026. A '\n' starts a new line
// (each sentence on its own line where it fits) and a no-break space keeps "data centres" together; the layout fits it at
// 44 px or more in portrait.
const CLOSING = 'Electricity for everyone.\nNot mainly for data\u00a0centres.';
// 0 to 1.1 s: the camera pulls back from one lit house (beat 6's close-up) to the whole field of 257, every one lit,
// with the cover's layout and shapes. 0.5 to 3 s: the campus stands, drawn plainly in slate and ink where it stood on
// the cover, while the closing line is read; 3 to 3.7 s it fades away and its place stays empty and quiet. From 1.3 s
// small teal lights (the devices we already have) wake one by one among the houses. 3.15 s: "We need to use what we
// already have."; the teal lights and the windows breathe together. 5 to 5.5 s: the field fades out, the line settles
// into the house end card (end-card-template.md, corrected 30 Nov) on clean brand navy, with "A Sovereign Web Studio film",
// the source line and "Voice made by AI"; held still from 5.5 s to 8.5 s. In portrait nothing that matters sits in
// y 880 to 1100 before the card (the captions' band).
// render(t) is a pure function of t; nothing random. WebGL through the THREE passed in: one full-frame shader draws the
// ground, the houses, the campus's fading outline and the teal lights; a 2D canvas on a second quad carries the type.
// A lab scene component (see ../harness.js). Apache-2.0. By the studio's scene-smith for c.productions-datacentres.
export const meta = {
  id: 'dc-end-3',
  title: 'End: use what we already have',
  beat: 'Beat 7 of film 2, "End". "Electricity for everyone. Not mainly for data centres." The field of 257 lit houses again, the campus gone from its place, small teal device lights among the homes; the closing line, "We need to use what we already have.", then the house end card.',
  seconds: 8.5,
  sources: [
    { title: 'Scottish Government, Energy Statistics for Scotland Q3 2025 (8.8 TWh domestic electricity, 2024)', url: 'https://www.gov.scot/publications/energy-statistics-for-scotland-q3-2025/pages/electricity-consumption/' },
    { title: 'National Records of Scotland, Households and Dwellings in Scotland 2025 (2.57 million households)', url: 'https://nrscotland.gov.uk/publications/households-and-dwellings-in-scotland-2025/' },
    { title: 'Chapelcross 1 GW campus as reported (Data Centre Dynamics)', url: 'https://datacenterdynamics.com/en/news/plans-filed-for-1gw-data-center-campus-at-former-nuclear-plant-in-scotland/' },
    { title: 'Chapelcross campus status (APRS, ref 26/1649/PIP)', url: 'https://aprs.scot/chapelcross-data-centre/' },
    { title: 'The arithmetic: site/productions/data-centres/fact-check.md', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/dev/site/productions/data-centres/fact-check.md' },
    { title: 'Dinis Cruz\'s words of 30 Nov 2026, source of option (c2): site/productions/data-centres/dinis-words.md', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/data-centres/dinis-words.md' },
    { title: 'The end-card template (design.c, adopted by the creative director)', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/office/creative-director/end-card-template.md' },
  ],
};

// ---- The numbers (the cover's) ----
const HOUSEHOLDS = 2.57e6, PER_HOUSE = 10000, TOTAL = Math.round(HOUSEHOLDS / PER_HOUSE);   // 257
const PX = 32, PY = 31, COLS = 29, ROWS = 9, HALF = 14, LAST = 12, FS = 22 / 32;
const houses = [];
for (let r = 0; r < ROWS; r++) for (let c = -HALF; c <= HALF; c++) { if (r === ROWS - 1 && Math.abs(c) > LAST) continue; houses.push({ r, c, lit: true }); }
const nLit = houses.filter((h) => h.lit).length;
if (houses.length !== 257 || TOTAL !== 257 || nLit !== 257) throw new Error(`count: ${houses.length} drawn, ${nLit} lit, figure ${TOTAL}`);
export const numbers = { TOTAL, DRAWN: houses.length, LIT: nLit };

// ---- The picture, in picture units, origin at the field's top centre (as dc-cover) ----
const FIELD_H = ((ROWS - 1) * PY + 27) * FS, FIELD_W = (HALF * PX + 13) * FS;
const CB = { x0: -100, x1: 100, y0: FIELD_H + 65, bw: 50, bh: 36 }; CB.y1 = CB.y0 + 2 * CB.bh;
const SITE = { x0: CB.x0 - 12, x1: CB.x1 + 12, y0: CB.y0 - 12, y1: CB.y1 + 12 };
// the teal lights: a few devices among the homes, in the gaps between houses (field units: column + 0.5, row), never
// on a house, so the 257 stay 257. They wake in this order.
const DEV = [[-6.5, 4], [5.5, 1], [-11.5, 1], [1.5, 6], [10.5, 5], [-2.5, 2], [-9.5, 7], [7.5, 8], [12.5, 2], [-13.5, 5], [3.5, 3]];
const ANCHOR = { c: 3, r: 0 };                         // the house beat 6 was close on; the pull-back starts from it

// ---- Colours and type ----
const NAVY0 = '#0b1420', NAVY1 = '#12263a', BRAND = '#0f1e3d', INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5', SLATE = '#33496a';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const LABEL = 'Drawn by code · voice made by AI · sources on the page';
const LINE2 = [[['We need to use what we', INK]], [['already', AMBER], [' have.', INK]]];      // "already" the accent, as the cover's "One"
const STUDIO = 'A Sovereign Web Studio film';
const SOURCE = ['Sources: studio.agents.sovereignweb.site/', 'productions/data-centres'];
const DISCLOSE = 'Voice made by AI';

// ---- Layouts (screen px). field: picture origin and scale while running, then under the end card. ----
// The card follows end-card-template.md scaled x0.667 (1080 to 720): the line 43 px Bold from y 347, 80 gap, the name
// 27 px, 43 gap, source 20 px at 75% (two lines), 11 gap, disclosure 20 px at 75%. No "Approved by" line yet.
const LAY = {
  // portrait: words and picture end by y 860, so the captions' band (y 880 to 1100) stays free until the card
  P: { label: [360, 196, 26, 24], text: { cx: 360, bottom: 446, maxW: 680, max: 64, min: 44, lines: 3 },
    field: { x: 360, y: 494, s: 1 }, fieldEnd: { x: 360, y: 524, s: 1 }, card: { top: 347, k: 1, line: 43 } },
  L: { label: [40, 26, 22, 22, 'left'], text: { cx: 340, bottom: 420, maxW: 520, max: 52, min: 36, lines: 4 },
    clipX: 624, field: { x: 940, y: 230, s: 0.88 }, fieldEnd: { x: 940, y: 250, s: 0.88 }, card: { top: 130, k: 1, line: 43 } },
};

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (v) => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };
const lerp = (a, b, k) => a + (b - a) * k;
const wrap = (g, text, maxW) => text.includes('\n') ? text.split('\n').flatMap((t) => wrap(g, t, maxW)) : wrap1(g, text, maxW);
const wrap1 = (g, text, maxW) => { const out = []; let cur = '';
  for (const w of text.split(' ')) { const s = cur ? `${cur} ${w}` : w; if (cur && g.measureText(s).width > maxW) { out.push(cur); cur = w; } else cur = s; }
  if (cur) out.push(cur); return out; };
// the largest size (in steps of 2) at which the line fits its width in at most T.lines lines
const fitText = (g, text, T) => { for (let fs = T.max; fs >= T.min; fs -= 2) { g.font = `700 ${fs}px ${FONT}`; const ls = wrap(g, text, T.maxW);
  if (ls.length <= T.lines && ls.every((l) => g.measureText(l).width <= T.maxW)) return { fs, ls }; } return null; };

export async function create({ canvas, THREE, reduced }) {
  try { await document.fonts?.load(`700 48px ${FONT}`); } catch (e) { /* the fallback sans measures close enough */ }
  { const g0 = document.createElement('canvas').getContext('2d'); const fit = fitText(g0, CLOSING, LAY.P.text);
    if (!fit) throw new Error('CLOSING does not fit at 44 px or more in three lines'); }

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor(NAVY0, 1);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene(), quad = new THREE.PlaneGeometry(2, 2);
  const v3 = (hex) => new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));

  const cells = new Uint8Array(COLS * ROWS * 4);
  for (const h of houses) { const k = h.r * COLS + h.c + HALF, i = k * 4; cells[i] = 255; cells[i + 1] = (Math.imul(k + 1, 2654435761) >>> 24) & 255; cells[i + 3] = 255; }
  const cellTex = new THREE.DataTexture(cells, COLS, ROWS, THREE.RGBAFormat); cellTex.magFilter = cellTex.minFilter = THREE.NearestFilter; cellTex.needsUpdate = true;

  const N = DEV.length;
  const U = { uRes: { value: new THREE.Vector2(720, 1280) }, uO: { value: new THREE.Vector2(360, 548) }, uS: { value: 1 },
    uCells: { value: cellTex }, uT: { value: 0 }, uBand: { value: 0 }, uClipX: { value: -1e5 }, uGhost: { value: 0 }, uCard: { value: 0 }, uBreath: { value: 0 }, uWarm: { value: 0 },
    uDev: { value: DEV.map(([c, r]) => new THREE.Vector4(c * PX, r * PY + 19.5, 0, 0)) },
    uNavy0: { value: v3(NAVY0) }, uNavy1: { value: v3(NAVY1) }, uBrand: { value: v3(BRAND) }, uInk: { value: v3(INK) },
    uAmber: { value: v3(AMBER) }, uTeal: { value: v3(TEAL) }, uSlate: { value: v3(SLATE) } };
  const f = (n) => n.toFixed(2);
  const mat = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float;
uniform vec2 uRes, uO; uniform float uS, uT, uGhost, uCard, uBreath, uWarm, uBand, uClipX; uniform sampler2D uCells; uniform vec4 uDev[${N}];
uniform vec3 uNavy0, uNavy1, uBrand, uInk, uAmber, uTeal, uSlate;
const float PX = ${f(PX)}, PY = ${f(PY)}, FS = ${FS.toFixed(5)}, FH = ${f(FIELD_H)};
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
float px(float d) { return d * uS; }
float pxF(float d) { return d * uS * FS; }
float line(float dpx, float w) { return clamp(w * 0.5 + 0.5 - abs(dpx), 0.0, 1.0); }
void main() {
  vec2 fp = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 p = (fp - uO) / uS, q = p / FS;
  vec3 col = mix(uNavy0, uNavy1, smoothstep(0.0, 1.0, clamp(fp.y / uRes.y, 0.0, 1.0)));
  float vig = length((fp / uRes - 0.5) * vec2(1.0, 0.8)); col *= 1.0 - 0.25 * smoothstep(0.35, 0.85, vig);
  vec3 ground = uBrand;                                                              // the end card: clean brand navy

  // portrait: the close-up's lower houses fade out above the captions' band (y 880 to 1100), which stays clear
  float keep = 1.0 - uBand * smoothstep(800.0, 870.0, fp.y);
  // landscape: the field lives in the right half only, so the pull-back never runs under the words (x 60 to 600);
  // in portrait uClipX is far off-screen and this is exactly 1
  keep *= smoothstep(uClipX, uClipX + 24.0, fp.x);
  // the warm haze over the field: 257 lit homes read as one lit place; warmer as the film closes
  float dfield = sdBox(p, vec4(-${f(FIELD_W)}, 0.0, ${f(FIELD_W)}, FH));
  col += keep * uAmber * (0.07 + 0.05 * uWarm + 0.03 * uBreath) * exp(-max(px(dfield), 0.0) / (40.0 + 30.0 * uWarm));

  // where the campus stood on the cover: its outline, faint, fading to nothing; the place left empty
  if (uGhost > 0.001) {
    float dc = sdBox(p, CB);
    vec2 b = (p - CB.xy) / vec2(${f(CB.bw)}, ${f(CB.bh)}); vec2 gg = abs(fract(b + 0.5) - 0.5) * vec2(${f(CB.bw)}, ${f(CB.bh)});
    float inside = step(-1.0 / uS, -dc), e = min(px(gg.x), px(gg.y));
    col = mix(col, uSlate * 1.35, uGhost * 0.85 * step(dc, 0.0));
    col = mix(col, uInk, uGhost * 0.9 * inside * clamp(1.5 - e, 0.0, 1.0));
    col = mix(col, uInk, uGhost * 0.7 * line(px(sdBox(p, SITE)), 1.5));
  }

  // the houses, as the cover: an amber outline, the faintest warmth inside, one lit window
  float c = floor(q.x / PX + 0.5), r = floor(q.y / PY);
  if (keep > 0.0 && r >= 0.0 && r < ${ROWS}.0 && abs(c) <= ${HALF}.0) {
    vec4 cell = texture2D(uCells, vec2((c + ${HALF}.0 + 0.5) / ${COLS}.0, (r + 0.5) / ${ROWS}.0));
    if (cell.r > 0.5) {
      vec2 lp = q - vec2(c * PX, r * PY); vec3 before = col;
      float dpx = pxF(sdHouse(lp)), inside = clamp(0.5 - dpx, 0.0, 1.0);
      float fl = 1.0 + 0.10 * uBreath - 0.05 * (0.5 + 0.5 * sin(uT * (2.0 + 3.0 * cell.g) + cell.g * 40.0));
      col = mix(col, uAmber * (0.10 + 0.04 * uWarm) + col * 0.9, inside);
      vec4 wb = vec4(-4.5, 13.5, 4.5, 22.0);
      float win = clamp(0.5 - pxF(sdBox(lp, wb)), 0.0, 1.0);
      col = mix(col, vec3(1.0, 0.88, 0.55) * fl, win);
      col += uAmber * 0.10 * fl * exp(-pxF(max(sdBox(lp, wb), 0.0)) / 3.0) * inside;
      col = mix(col, uAmber * 0.95, line(dpx, 2.0 * min(uS, 2.0)));
      col = mix(before, col, keep);
    }
  }

  // the teal lights: the laptops, tablets and phones already in these homes, each a small point with its glow
  for (int i = 0; i < ${N}; i++) {
    vec4 d = uDev[i]; if (d.z <= 0.001) continue;
    float dd = length(q - d.xy) * FS * uS;
    float k = d.z * (1.0 + 0.35 * d.w);
    col += uTeal * k * (0.75 * exp(-dd / 5.0) + 0.22 * exp(-dd / 18.0));
    col = mix(col, mix(uTeal, vec3(0.85, 1.0, 0.97), 0.35 * d.w), d.z * clamp(3.6 * min(uS, 2.0) - dd, 0.0, 1.0));
  }
  gl_FragColor = vec4(mix(col, ground, uCard), 1.0);                                // the field fades out as the card comes in
}` });
  const bg = new THREE.Mesh(quad, mat); bg.frustumCulled = false; bg.renderOrder = 0; scene.add(bg);

  const hud = document.createElement('canvas'), g = hud.getContext('2d'), tex = new THREE.CanvasTexture(hud);
  tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const hudMat = new THREE.ShaderMaterial({ uniforms: { map: { value: tex } }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = texture2D(map, vUv); }' });
  const hudMesh = new THREE.Mesh(quad, hudMat); hudMesh.frustumCulled = false; hudMesh.renderOrder = 1; scene.add(hudMesh);

  let size = '', fit = null, big2 = null;
  const runsW = (ln) => ln.reduce((a, [s]) => a + g.measureText(s).width, 0);
  function layout(w, h, L) {
    hud.width = w; hud.height = h; renderer.setSize(w, h, false); tex.dispose(); /* a new size needs new texture storage: three keeps the first size otherwise, and the 16:9 switch would stretch the old picture */
    fit = fitText(g, CLOSING, L.text) || (g.font = `700 ${L.text.min}px ${FONT}`, { fs: L.text.min, ls: wrap(g, CLOSING, L.text.maxW) });
    g.font = `700 ${L.text.max}px ${FONT}`; const wd = Math.max(...LINE2.map(runsW));
    big2 = Math.min(L.text.max, Math.floor(L.text.max * L.text.maxW / wd));
  }

  function drawHud(t, w, h, L, T) {
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.textAlign = 'center'; g.letterSpacing = '0px';
    // while the camera is still close on one house, a soft navy wash behind the words keeps them legible
    if (T.scrim > 0.01) { const gr = g.createRadialGradient(L.text.cx, L.text.bottom - 70, 10, L.text.cx, L.text.bottom - 70, L.text.maxW * 0.85);
      gr.addColorStop(0, `rgba(11,20,32,${0.92 * T.scrim})`); gr.addColorStop(0.6, `rgba(11,20,32,${0.85 * T.scrim})`); gr.addColorStop(1, 'rgba(11,20,32,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
    // the label line, as the cover, fitted to the width, never under its floor
    let lfs = L.label[2]; g.font = `400 ${lfs}px ${FONT}`; const room = Math.min(w, 1000) - 36, lw = g.measureText(LABEL).width;
    if (lw > room) { lfs = Math.max(L.label[3], Math.floor(lfs * room / lw * 10) / 10); g.font = `400 ${lfs}px ${FONT}`; }
    g.globalAlpha = 1; g.fillStyle = 'rgba(244,241,232,0.7)'; g.textBaseline = 'top'; g.textAlign = L.label[4] || 'center'; g.fillText(LABEL, L.label[0], L.label[1]); g.textAlign = 'center';
    g.textBaseline = 'alphabetic';
    const X = L.text, lead = 1.12;
    // the closing line, centred, bottom-anchored over the field; it rises in and leaves upwards
    if (T.a1 > 0) {
      g.font = `700 ${fit.fs}px ${FONT}`; g.fillStyle = INK; g.globalAlpha = T.a1;
      const n = fit.ls.length, y0 = X.bottom - (n - 1) * fit.fs * lead + T.y1;
      fit.ls.forEach((s, i) => g.fillText(s, X.cx, y0 + i * fit.fs * lead));
    }
    // "We need to use what we already have.": the same place, then it settles into the end card's line
    if (T.a2 > 0) {
      const C = L.card, k = T.card, fs = lerp(big2, C.line * C.k, k), cx = lerp(X.cx, w / 2, k);
      const yb = lerp(X.bottom - fs * lead, C.top + C.line * C.k, k) + T.y2;
      g.font = `700 ${fs}px ${FONT}`; g.globalAlpha = T.a2; g.textAlign = 'left';
      LINE2.forEach((ln, i) => { let x = cx - runsW(ln) / 2; for (const [s, c] of ln) { g.fillStyle = c === INK ? (k > 0.5 ? '#ffffff' : INK) : c; g.fillText(s, x, yb + i * fs * (k > 0 ? lerp(lead, 1.2, k) : lead)); x += g.measureText(s).width; } });
      g.textAlign = 'center';
      // the rest of the card, per the template, each fading in its turn (held still from 5.6 s)
      if (T.rest > 0) {
        const sc = C.k, big = C.line * sc; let y = C.top + big + big * 1.2 + 80 * sc + 27 * sc;
        g.globalAlpha = smooth(T.rest * 3); g.font = `400 ${27 * sc}px ${FONT}`; g.fillStyle = '#ffffff'; g.fillText(STUDIO, w / 2, y);
        y += 43 * sc + 24 * sc; g.font = `400 ${24 * sc}px ${FONT}`; g.fillStyle = 'rgba(255,255,255,0.75)';
        g.globalAlpha = smooth(T.rest * 3 - 0.8);
        for (const s of SOURCE) { g.fillText(s, w / 2, y); y += 24 * sc * 1.3; }
        y += (11 - 24 * 0.3) * sc + 0; g.globalAlpha = smooth(T.rest * 3 - 1.4); g.fillText(DISCLOSE, w / 2, y + 24 * sc * 0.0);
      }
    }
    g.globalAlpha = 1; tex.needsUpdate = true;
  }

  // the whole timeline, from t alone
  function timeline(t) {
    // 0 to 1.1 s the pull-back; the campus's outline is there from 0.5 s, clear, until the closing line is read (3 s);
    // 5 to 5.5 s the field fades out and the card comes in on clean brand navy; held still from 5.5 s to 8.5 s
    const pull = smooth(t / 1.1), scrim = 1 - smooth((t - 0.4) / 0.7), card = smooth((t - 4.9) / 0.5);
    return {
      scrim, zoom: lerp(5.2, 1, 1 - Math.pow(1 - clamp(t / 1.1, 0, 1), 3)), pull,
      ghost: smooth((t - 0.5) / 0.4) * (1 - smooth((t - 3.0) / 0.7)),
      a1: smooth((t - 0.05) / 0.35) * (1 - smooth((t - 2.95) / 0.3)), y1: 18 * (1 - smooth((t - 0.05) / 0.4)) - 26 * smooth((t - 2.95) / 0.3),
      a2: smooth((t - 3.15) / 0.35), y2: 18 * (1 - smooth((t - 3.15) / 0.4)),
      breath: smooth((t - 3.3) / 0.5) * (0.5 - 0.5 * Math.cos(2 * Math.PI * Math.max(0, t - 3.3) / 1.3)) * (1 - card),
      warm: smooth((t - 3.0) / 1.5), card, rest: clamp((t - 5.2) / 0.3, 0, 1),
    };
  }

  function render(time, w, h) {
    const t = reduced ? meta.seconds : clamp(time, 0, meta.seconds), L = h >= w ? LAY.P : LAY.L, T = timeline(t);
    if (`${w}x${h}` !== size) { size = `${w}x${h}`; layout(w, h, L); }
    U.uRes.value.set(w, h); U.uBand.value = h > w ? 1 : 0; U.uClipX.value = L.clipX ?? -1e5;
    // the field: zoomed on the anchor house at first, the house held where it will land; then, from 4.5 s, down under the card
    const F = L.field, E = L.fieldEnd, s1 = lerp(F.s, E.s, T.card), ox = lerp(F.x, E.x, T.card), oy = lerp(F.y, E.y, T.card);
    const ax = ox + ANCHOR.c * PX * FS * s1, ay = oy + (ANCHOR.r * PY + 15) * FS * s1, z = T.zoom;
    U.uS.value = s1 * z; U.uO.value.set(ax + (ox - ax) * z, ay + (oy - ay) * z);
    U.uT.value = t; U.uGhost.value = T.ghost; U.uCard.value = T.card; U.uBreath.value = T.breath; U.uWarm.value = T.warm;
    DEV.forEach((d, i) => { const on = smooth((t - 1.3 - i * 0.15) / 0.25), v = U.uDev.value[i];
      v.z = on; v.w = T.breath * (0.5 + 0.5 * Math.sin(i * 1.7)) + 0.6 * Math.exp(-Math.pow((t - 1.45 - i * 0.15) / 0.12, 2)); });
    drawHud(t, w, h, L, T);
    renderer.render(scene, camera);
  }
  return { render, dispose() { quad.dispose(); mat.dispose(); hudMat.dispose(); tex.dispose(); cellTex.dispose(); renderer.dispose(); } };
}
