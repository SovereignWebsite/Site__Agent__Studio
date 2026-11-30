// Film 2, beat 4, "Our proof" (7 s). The code card beside the tablet it draws on, stacked for a vertical film: above,
// nine real-looking lines of this film's own cover code (the house field, then the campus); below, a generic tablet
// outline. The lines type in once (0 to 1 s); then each line lights in turn and the tablet draws what that line draws,
// one stroke at a time: the field of homes row by row (1.5 to 3.3 s), the eight campus blocks (3.4 to 4.4 s), the
// campus's own power line, then the "≈" between them. At 5.4 s the frame is complete and a small teal light comes on.
// "Written by AI." rises with the voice's first line, "Drawn by code." with its second.
// render(t) is a pure function of t; nothing random. WebGL through the THREE passed in: a full-frame shader draws the
// ground and every glow (the lit code line, the pen tip, the warm field, the teal light); a 2D canvas on a second quad
// carries the strokes and the type. A lab scene component (see ../harness.js). Apache-2.0. By the studio's scene-smith.
export const meta = {
  id: 'dc-proof',
  title: 'Our proof: written by AI, drawn by code',
  beat: 'Beat 4 of film 2, "Our proof". AI wrote this film\'s code and words once; the code card\'s lines light one by one as a tablet draws the film\'s own picture, stroke by stroke.',
  seconds: 7,
  sources: [
    { title: 'The studio\'s own records: site/productions/data-centres/restart.md', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/data-centres/restart.md' },
    { title: 'not-an-ai-video: the same claim, made by the studio\'s earlier film', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/dev/site/productions/not-an-ai-video' },
    { title: 'The cover code these lines come from: lab/dc-cover/scene.js', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/lab/dc-cover/scene.js' },
  ],
};

// ---- Colours and type (the cover's) ----
const NAVY0 = '#0b1420', INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5', SLATE = '#33496a';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const MONO = '"JetBrains Mono", "DejaVu Sans Mono", ui-monospace, Menlo, Consolas, monospace';
const LABEL = 'Drawn by code · voice made by AI · sources on the page';
const HEAD = [['Written by AI.', INK], ['Drawn by code.', TEAL]];

// ---- The code card: the cover's own structure, shortened. Each line drives one part of the drawing. ----
const CODE = [
  '// beat 0: the homes, then the campus',
  'for (let r = 0; r < ROWS; r++)',
  '  for (let c = -HALF; c <= HALF; c++)',
  '    if (r < 8 || abs(c) <= 12)',
  '      house(c * PX, r * PY, AMBER);',
  'for (let i = 0; i < 8; i++)',
  '  block(i % 4 * BW, (i >> 2) * BH);',
  'line(0, CB.y1, 0, FEED.y1, AMBER);',
  "text('≈', 0, APPROX, AMBER);",
];
const KEYW = /^(for|let|if)$/, CALL = /^(house|block|line|text|abs)$/, CONST = /^(AMBER|ROWS|HALF|PX|PY|BW|BH|CB|FEED|APPROX)$/;
const tokens = (s) => s.match(/\/\/.*$|'[^']*'|[A-Za-z_]\w*|\d+|\s+|./g);

// ---- Timing (s) ----
const TYPE0 = 0.05, TYPE1 = 1.0;                       // the code types in, once
const H0 = 1.5, H1 = 3.3, HD = 0.2;                   // houses: start, end, one house's stroke
const B0 = 3.45, B1 = 4.3, BD = 0.16, S0 = 4.25;      // blocks, then the site outline
const L0 = 4.45, L1 = 4.85, A0 = 4.9, A1 = 5.35, DONE = 5.4;
// which code line is lit, and how much: a step list [start, line]
const HOT = [[1.0, 0], [1.2, 1], [1.32, 2], [1.42, 3], [1.5, 4], [3.3, 5], [3.42, 6], [4.4, 7], [4.88, 8], [5.4, -1]];

// ---- The tiny picture on the tablet, in screen units (origin at the screen's centre; screen 496 x 296) ----
const SW = 496, SH = 296, PITCH_X = 15.5, PITCH_Y = 14, HS = 0.44, FIELD_TOP = -116;
const houses = [];
for (let r = 0; r < 9; r++) for (let c = -14; c <= 14; c++) if (r < 8 || Math.abs(c) <= 12) houses.push({ x: c * PITCH_X, y: FIELD_TOP + r * PITCH_Y });
if (houses.length !== 257) throw new Error(`houses drawn: ${houses.length}`);
const HOUSE = [[-13, 27], [-13, 12], [0, 0], [13, 12], [13, 27], [-13, 27]];
const BW = 34, BH = 22, CBX = -68, CBY = 46;
const blocks = []; for (let i = 0; i < 8; i++) blocks.push({ x: CBX + (i % 4) * BW, y: CBY + (i >> 2) * BH });
const SITE = { x0: CBX - 7, y0: CBY - 7, x1: CBX + 4 * BW + 7, y1: CBY + 2 * BH + 7 };
const FEED = { y0: CBY + 2 * BH, y1: SITE.y1 + 18 }, APX = 27;

// ---- Layouts (screen px) ----
const LAY = {
  P: { label: [18, 168, 26, 24], card: [28, 204, 664, 352], code: 24, lh: 34, pad: 22,
    tab: [90, 596, 540, 340], bez: 22, head: { x: 360, base: [1006, 1072], size: 64, one: false } },
  L: { label: [48, 54, 22, 20], card: [40, 112, 600, 352], code: 24, lh: 34, pad: 20,
    tab: [690, 118, 540, 340], bez: 22, head: { x: 640, base: [584], size: 46, one: true } },
};

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (v) => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };
const win = (t, a, b) => smooth((t - a) / (b - a));

// draw the first fraction p of a polyline, returning the tip
function partial(g, pts, p) {
  let len = 0; const seg = [];
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); len += d; }
  let left = len * clamp(p, 0, 1); g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); let tip = pts[0];
  for (let i = 1; i < pts.length && left > 0; i++) {
    const k = Math.min(1, left / seg[i - 1]), a = pts[i - 1], b = pts[i];
    tip = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; g.lineTo(tip[0], tip[1]); left -= seg[i - 1];
  }
  g.stroke(); return tip;
}
const rrPts = (x, y, w, h, r) => { const p = [], arc = (cx, cy, a0) => { for (let i = 0; i <= 6; i++) { const a = a0 + i / 6 * Math.PI / 2; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } };
  arc(x + r, y + r, Math.PI); arc(x + w - r, y + r, -Math.PI / 2); arc(x + w - r, y + h - r, 0); arc(x + r, y + h - r, Math.PI / 2); p.push(p[0]); return p; };
const rectPts = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
const wave = (x0, x1, y, a) => { const p = []; for (let i = 0; i <= 24; i++) { const u = i / 24; p.push([x0 + (x1 - x0) * u, y - a * Math.sin(u * Math.PI * 2)]); } return p; };

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor(NAVY0, 1);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene(), quad = new THREE.PlaneGeometry(2, 2);
  const v3 = (hex) => new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));
  const V4 = () => ({ value: new THREE.Vector4() });
  const U = { uRes: { value: new THREE.Vector2(720, 1280) }, uHot: V4(), uPen: V4(), uField: V4(), uLight: V4(), uTab: V4(), uCard: V4(),
    uK: V4(), uNavy0: { value: v3(NAVY0) }, uNavy1: { value: v3('#12263a') }, uAmber: { value: v3(AMBER) }, uTeal: { value: v3(TEAL) } };
  const mat = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float;
uniform vec2 uRes; uniform vec4 uHot, uPen, uField, uLight, uTab, uCard, uK; uniform vec3 uNavy0, uNavy1, uAmber, uTeal;
float sdBox(vec2 p, vec4 r) { vec2 c = (r.xy + r.zw) * 0.5, h = (r.zw - r.xy) * 0.5, d = abs(p - c) - h; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
void main() {
  vec2 fp = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec3 col = mix(uNavy0, uNavy1, smoothstep(0.0, 1.0, fp.y / uRes.y));
  float vig = length((fp / uRes - 0.5) * vec2(1.0, 0.8)); col *= 1.0 - 0.25 * smoothstep(0.35, 0.85, vig);
  // the card: a deep panel with a faint teal halo
  float dc = sdBox(fp, uCard);
  col += uTeal * 0.05 * uK.x * exp(-max(dc, 0.0) / 50.0);
  if (dc < 0.0) col = mix(col, vec3(0.03, 0.065, 0.10), 0.9 * uK.x);
  // the lit line: a teal bar with a soft bloom
  float dh = sdBox(fp, uHot);
  col += uTeal * uK.y * (0.10 * exp(-max(dh, 0.0) / 14.0)) ;
  if (dh < 0.0) col = mix(col, uTeal, 0.17 * uK.y);
  // the tablet's screen: dark until it wakes, then a faint glass; the field's warmth grows as it is drawn
  float ds = sdBox(fp, uTab);
  if (ds < 0.0) col = mix(col, mix(vec3(0.03, 0.055, 0.085), vec3(0.05, 0.09, 0.13), uK.z), 0.95 * uLight.z);
  float df = sdBox(fp, uField);
  col += uAmber * uK.w * (0.08 * exp(-max(df, 0.0) / 10.0) + 0.03 * exp(-max(df, 0.0) / 40.0)) * step(ds, 0.0);
  col += uAmber * uK.w * 0.025 * exp(-max(ds, 0.0) / 60.0) * step(0.0, ds);
  // the pen tip, where the code is drawing now
  float dp = length(fp - uPen.xy);
  col += mix(uTeal, vec3(1.0), 0.3) * uPen.w * (0.55 * exp(-dp / 5.0) + 0.18 * exp(-dp / 22.0));
  // the small teal light on the tablet
  float dl = length(fp - uLight.xy);
  col += uTeal * uLight.w * (0.9 * smoothstep(5.5, 3.5, dl) + 0.35 * exp(-dl / 12.0) + 0.10 * exp(-dl / 50.0));
  gl_FragColor = vec4(col, 1.0);
}` });
  const bg = new THREE.Mesh(quad, mat); bg.frustumCulled = false; scene.add(bg);

  const hud = document.createElement('canvas'), g = hud.getContext('2d'), tex = new THREE.CanvasTexture(hud);
  tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.generateMipmaps = false;
  const hudMat = new THREE.ShaderMaterial({ uniforms: { map: { value: tex } }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = texture2D(map, vUv); }' });
  const hudMesh = new THREE.Mesh(quad, hudMat); hudMesh.frustumCulled = false; hudMesh.renderOrder = 1; scene.add(hudMesh);

  let size = '', spacing = 0;
  function render(time, w, h) {
    const t = reduced ? meta.seconds : clamp(time, 0, meta.seconds), P = h >= w, L = P ? LAY.P : LAY.L;
    if (`${w}x${h}` !== size) {
      size = `${w}x${h}`; renderer.setSize(w, h, false); hud.width = w; hud.height = h; U.uRes.value.set(w, h);
      // the code is never under 24 px: tighten its spacing a touch if the longest line would overrun the card
      g.font = `500 ${L.code}px ${MONO}`; const widest = Math.max(...CODE.map((s) => g.measureText(s).width)), room = L.card[2] - 2 * L.pad - 8;
      spacing = widest > room ? -Math.min(1.2, (widest - room) / 37) : 0;
    }
    g.clearRect(0, 0, w, h); g.lineCap = 'round'; g.lineJoin = 'round';
    const [cx, cy, cw, ch] = L.card, [tx, ty, tw, th] = L.tab, bz = L.bez;
    const cardIn = reduced ? 1 : 0.6 + 0.4 * win(t, 0, 0.2), tabIn = win(t, 0, 0.5);

    // ---- the label line ----
    g.textBaseline = 'top'; g.textAlign = 'left'; let lfs = L.label[2]; g.font = `400 ${lfs}px ${FONT}`;
    const lroom = P ? w - 2 * L.label[0] : 600, lw = g.measureText(LABEL).width;
    if (lw > lroom) { lfs = Math.max(L.label[3], Math.floor(lfs * lroom / lw * 10) / 10); g.font = `400 ${lfs}px ${FONT}`; }
    g.fillStyle = 'rgba(244,241,232,0.7)'; g.fillText(LABEL, L.label[0], L.label[1]);

    // ---- the code card ----
    g.globalAlpha = cardIn; g.strokeStyle = 'rgba(95,208,197,0.55)'; g.lineWidth = 1.5;
    g.beginPath(); g.roundRect(cx + 0.5, cy + 0.5, cw - 1, ch - 1, 14); g.stroke();
    g.fillStyle = TEAL; g.fillRect(cx + 1, cy + 22, 3, ch - 44);           // a teal spine on the card's edge
    g.globalAlpha = 1;
    // which line is lit
    let hot = -1, hotAt = 0; for (const [s, i] of HOT) if (t >= s) { hot = i; hotAt = s; }
    const hotK = hot < 0 ? 0 : win(t, hotAt, hotAt + 0.08);
    // the loop body stays softly lit while the houses draw (lines 1 to 4), and the block loop while blocks draw
    const inLoop = (i) => (t >= 1.5 && t < 3.3 && i >= 1 && i <= 3) || (t >= 3.42 && t < 4.4 && i === 5);
    let hotEnd = null; const chars = Math.floor(win(t, TYPE0, TYPE1) * CODE.join('').length); let used = 0, cursor = null;
    g.font = `500 ${L.code}px ${MONO}`; g.letterSpacing = `${spacing.toFixed(2)}px`; g.textBaseline = 'alphabetic';
    CODE.forEach((line, i) => {
      const y = cy + L.pad + i * L.lh, base = y + L.lh * 0.72, x0 = cx + L.pad + 6;
      const shown = clamp(chars - used, 0, line.length); used += line.length;
      const isHot = i === hot, soft = inLoop(i), after = t >= DONE;
      if (isHot) U.uHot.value.set(cx + 8, y + 1, cx + cw - 8, y + L.lh - 1);
      if (soft) { g.fillStyle = 'rgba(95,208,197,0.07)'; g.fillRect(cx + 8, y + 1, cw - 16, L.lh - 2); }
      if (isHot) { g.fillStyle = TEAL; g.globalAlpha = hotK; g.fillRect(cx + 8, y + 4, 4, L.lh - 8); g.globalAlpha = 1; }
      // syntax: comment dim, keywords teal, calls ink, constants amber-ish for colours, numbers teal
      let x = x0, n = 0, dim = t > TYPE1 && !isHot && !soft && !after ? 0.55 : 1;
      for (const tok of tokens(line) || []) {
        if (n >= shown) break; const part = tok.slice(0, shown - n); n += tok.length;
        let c = INK, a = 0.92;
        if (tok.startsWith('//')) { c = INK; a = 0.5; } else if (KEYW.test(tok)) c = TEAL; else if (CALL.test(tok)) { c = TEAL; a = 1; }
        else if (tok === 'AMBER') c = AMBER; else if (CONST.test(tok)) { c = INK; a = 1; } else if (/^\d+$/.test(tok)) c = TEAL; else if (/^[^\w\s]$/.test(tok)) a = 0.6;
        if (isHot) a = Math.min(1, a + 0.3 * hotK);
        g.globalAlpha = a * dim; g.fillStyle = c; g.fillText(part, x, base); x += g.measureText(part).width;
      }
      g.globalAlpha = 1;
      if (isHot) hotEnd = [x, y + L.lh / 2];
      if (shown > 0 && shown < line.length) cursor = [x, y];
      if (shown === line.length && chars < CODE.join('').length && used === chars) cursor = [x, y];
    });
    if (cursor && t < TYPE1 + 0.1) { g.fillStyle = TEAL; g.fillRect(cursor[0] + 2, cursor[1] + 6, L.code * 0.55, L.lh - 12); }
    g.letterSpacing = '0px';

    // ---- the tablet: a generic outline, 3 px ink, no brand ----
    const ox = tx + tw / 2, oy = ty + th / 2, sx = tx + bz, sy = ty + bz, sw = tw - 2 * bz, sh = th - 2 * bz, k = Math.min(sw / SW, sh / SH);
    g.strokeStyle = INK; g.lineWidth = 3;
    if (tabIn < 1) partial(g, rrPts(tx, ty, tw, th, 28), tabIn); else { g.beginPath(); g.roundRect(tx, ty, tw, th, 28); g.stroke(); }
    g.strokeStyle = 'rgba(244,241,232,0.35)'; g.lineWidth = 1.5; g.globalAlpha = win(t, 0.4, 0.8);
    g.beginPath(); g.roundRect(sx, sy, sw, sh, 6); g.stroke(); g.globalAlpha = 1;
    U.uTab.value.set(sx, sy, sx + sw, sy + sh);

    // ---- the frame being drawn, in screen units ----
    g.save(); g.beginPath(); g.rect(sx, sy, sw, sh); g.clip(); g.translate(ox, oy); g.scale(k, k);
    let pen = null;
    // houses: each outline traced in turn, row by row; its window lights when the outline closes
    const step = (H1 - H0 - HD) / (houses.length - 1); let drawn = 0;
    houses.forEach((hh, i) => {
      const s = H0 + i * step, p = (t - s) / HD; if (p <= 0) return;
      const pts = HOUSE.map(([a, b]) => [hh.x + a * HS, hh.y + b * HS]);
      g.strokeStyle = AMBER; g.lineWidth = 1.5; const tip = partial(g, pts, p);
      if (p < 1) pen = tip; else drawn++;
      const wl = clamp((p - 1) / 0.6, 0, 1);
      const fl = t > DONE ? 1 - 0.35 * win(t, DONE, DONE + 0.5) * (0.5 + 0.5 * Math.sin(t * (3 + (i * 37 % 11) * 0.4) + i * 2.399)) : 1;
      if (wl > 0) { g.globalAlpha = wl * fl; g.fillStyle = '#ffe08c'; g.fillRect(hh.x - 4.5 * HS, hh.y + 13.5 * HS, 9 * HS, 8.5 * HS); g.globalAlpha = 1; }
    });
    // the campus: eight blocks traced one by one, then filled slate with lit windows; then the site outline
    blocks.forEach((b, i) => {
      const s = B0 + i * ((B1 - B0 - BD) / 7), p = (t - s) / BD; if (p <= 0) return;
      const f = clamp((p - 1) / 0.8, 0, 1);
      if (f > 0) {
        g.globalAlpha = f; g.fillStyle = SLATE; g.fillRect(b.x, b.y, BW, BH);
        g.fillStyle = 'rgba(255,200,87,0.18)'; g.fillRect(b.x, b.y, BW, BH);
        g.fillStyle = AMBER; for (let wx = 0; wx < 4; wx++) for (let wy = 0; wy < 2; wy++) g.fillRect(b.x + 5 + wx * 6.8, b.y + 7 + wy * 7, 3.8, 3.6);
        g.globalAlpha = 1;
      }
      g.strokeStyle = INK; g.lineWidth = 1.5; const tip = partial(g, rectPts(b.x, b.y, BW, BH), p); if (p < 1) pen = tip;
    });
    { const p = (t - S0) / 0.25; if (p > 0) { g.strokeStyle = 'rgba(244,241,232,0.6)'; g.lineWidth = 1; const tip = partial(g, rectPts(SITE.x0, SITE.y0, SITE.x1 - SITE.x0, SITE.y1 - SITE.y0), p); if (p < 1) pen = tip; } }
    // the campus's own power line, from its foot down to the grid
    { const p = (t - L0) / (L1 - L0); if (p > 0) { g.strokeStyle = AMBER; g.lineWidth = 4; const tip = partial(g, [[0, FEED.y0], [0, FEED.y1]], p); if (p < 1) pen = tip; } }
    // the "≈", as two strokes
    { const p1 = (t - A0) / ((A1 - A0) / 2), p2 = (t - A0 - (A1 - A0) / 2) / ((A1 - A0) / 2);
      g.strokeStyle = AMBER; g.lineWidth = 3.2;
      if (p1 > 0) { const tip = partial(g, wave(-13, 13, APX - 4, 3), p1); if (p1 < 1) pen = tip; }
      if (p2 > 0) { const tip = partial(g, wave(-13, 13, APX + 4, 3), p2); if (p2 < 1) pen = tip; } }
    g.restore();

    // ---- the teal light, on the tablet's right edge ----
    const lightOn = win(t, DONE, DONE + 0.25), lx = tx + tw - bz / 2, ly = ty + th / 2;
    g.strokeStyle = `rgba(244,241,232,${(0.45 * win(t, 0.4, 0.6)).toFixed(3)})`; g.lineWidth = 1; g.beginPath(); g.arc(lx, ly, 4.5, 0, Math.PI * 2); g.stroke();
    U.uLight.value.set(lx, ly, win(t, 0.3, 0.7), lightOn);

    // ---- the thread: from the lit line to the pen tip, so the line visibly draws the stroke ----
    if (pen && hotEnd) {
      const px = ox + pen[0] * k, py = oy + pen[1] * k, ax = hotEnd[0] + 14, ay = hotEnd[1], ex = cx + cw - 2;
      g.save(); g.strokeStyle = TEAL; g.lineWidth = 2; g.globalAlpha = 0.75 * hotK; g.shadowColor = TEAL; g.shadowBlur = 8;
      g.setLineDash([2, 7]); g.lineDashOffset = -t * 60;
      g.beginPath(); g.moveTo(ax, ay); g.lineTo(ex, ay);
      if (P) g.bezierCurveTo(ex + 22, ay, ex + 22, ty - 20, px + (ex - px) * 0.35, ty + 6); else g.bezierCurveTo(ex + 40, ay, tx - 30, py, tx + 6, py);
      g.lineTo(px, py); g.stroke(); g.restore();
    }
    // ---- the frame is complete: one ring from the light, the card's edge brightens ----
    const ring = (t - DONE) / 0.9;
    if (ring > 0 && ring < 1) { g.strokeStyle = TEAL; g.globalAlpha = 0.8 * (1 - ring); g.lineWidth = 2; g.beginPath(); g.arc(lx, ly, 6 + ring * 46, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1; }
    { const f = win(t, DONE, DONE + 0.3); if (f > 0) { g.strokeStyle = TEAL; g.globalAlpha = 0.5 * f; g.lineWidth = 2; g.beginPath(); g.roundRect(cx + 0.5, cy + 0.5, cw - 1, ch - 1, 14); g.stroke(); g.globalAlpha = 1; } }

    // ---- the line ----
    const Hd = L.head; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = `700 ${Hd.size}px ${FONT}`;
    const ins = [win(t, 1.8, 2.25), win(t, 4.15, 4.6)];
    if (Hd.one) {
      const wA = g.measureText(HEAD[0][0] + ' ').width, wB = g.measureText(HEAD[1][0]).width, x0 = Hd.x - (wA + wB) / 2; g.textAlign = 'left';
      HEAD.forEach(([s, c], i) => { g.globalAlpha = ins[i]; g.fillStyle = c; g.fillText(s, i ? x0 + wA : x0, Hd.base[0] + (1 - ins[i]) * 18); });
    } else HEAD.forEach(([s, c], i) => { g.globalAlpha = ins[i]; g.fillStyle = c; g.fillText(s, Hd.x, Hd.base[i] + (1 - ins[i]) * 22); });
    g.globalAlpha = 1;
    tex.needsUpdate = true;

    // ---- the glows ----
    const fieldK = drawn / houses.length;
    const fx0 = ox + (-14 * PITCH_X - 13 * HS) * k, fx1 = ox + (14 * PITCH_X + 13 * HS) * k, fy0 = oy + FIELD_TOP * k, fy1 = oy + (FIELD_TOP + Math.max(0, Math.ceil(drawn / 29) - 1) * PITCH_Y + 27 * HS) * k;
    U.uField.value.set(fx0, fy0, fx1, fy1);
    U.uCard.value.set(cx, cy, cx + cw, cy + ch);
    U.uK.value.set(cardIn, hot >= 0 ? hotK : 0, win(t, 1.0, 1.4), fieldK * (1 + 0.25 * win(t, DONE, DONE + 0.4)));
    if (pen) U.uPen.value.set(ox + pen[0] * k, oy + pen[1] * k, 0, 1); else U.uPen.value.w = 0;
    renderer.render(scene, camera);
  }
  return { render, dispose() { quad.dispose(); mat.dispose(); hudMat.dispose(); tex.dispose(); renderer.dispose(); } };
}
