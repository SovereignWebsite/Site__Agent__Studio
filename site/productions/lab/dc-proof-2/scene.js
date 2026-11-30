// Film 2, beat 4, "Our proof" (7 s). The tablet is the hero: a generic outline 600 px wide, drawing a small copy of the
// film's own cover (the field of 257 homes, the "≈", the eight-block campus and its power line), one stroke at a time.
// Above it, a code card shows five lines at a time of the code that is drawing it: the lines on the card are this
// scene's own lines, copied verbatim from the block in render() below (only the common indentation is dropped), and the
// card scrolls so the line drawing now sits in the middle, lit, with a teal thread from it to the pen tip.
// 0 to 0.55 s the card types in and the house loop lights; houses draw 0.55 to 2.75 s, the campus 2.85 to 4.05 s, the
// power line and the "≈" to 4.95 s; at 5.0 s a small teal light comes on. "Written by AI." rises at 1.8 s with the
// voice's first line, "Drawn by code." at 4.15 s with its second. Portrait keeps y 880 to 1100 free for captions.
// render(t) is a pure function of t; nothing random. WebGL through the THREE passed in: a full-frame shader draws the
// ground and every glow; a 2D canvas on a second quad carries the strokes and the type. A lab scene component (see
// ../harness.js). Apache-2.0. By the studio's scene-smith.
export const meta = {
  id: 'dc-proof-2',
  title: 'Our proof: written by AI, drawn by code',
  beat: 'Beat 4 of film 2, "Our proof". AI wrote this film\'s code and words once; the code card\'s lines (this scene\'s own code) light one by one as a tablet draws the film\'s own picture, stroke by stroke.',
  seconds: 7,
  sources: [
    { title: 'The studio\'s own records: site/productions/data-centres/restart.md', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/data-centres/restart.md' },
    { title: 'not-an-ai-video: the same claim, made by the studio\'s earlier film', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/dev/site/productions/not-an-ai-video' },
    { title: 'The code on the card: this scene, lab/dc-proof/scene.js', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/lab/dc-proof/scene.js' },
  ],
};

// ---- Colours and type (the cover's) ----
const NAVY0 = '#0b1420', INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5', SLATE = '#33496a';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const MONO = '"JetBrains Mono", "DejaVu Sans Mono", ui-monospace, Menlo, Consolas, monospace';
const LABEL = 'Drawn by code · voice made by AI · sources on the page';
const HEAD = [['Written by AI.', INK], ['Drawn by code.', TEAL]];

// ---- The card: the drawing block in render(), verbatim (keep the two in step) ----
const CODE = [
  'for (let r = 0; r < ROWS; r++)',
  '  for (let c = -HALF; c <= HALF; c++)',
  '    if (r < ROWS - 1 || abs(c) <= LAST)',
  '      houses.push([c * PX, r * PY]);',
  'houses.forEach(([x, y], i) =>',
  '  house(g, x, y, (t - H0 - i * HS) / HD));',
  'for (let i = 0; i < 8; i++)',
  '  blocks.push([i % 4 * BW, (i >> 2) * BH]);',
  'blocks.forEach(([x, y], i) =>',
  '  block(g, x, y, (t - B0 - i * BS) / BD));',
  'stroke(g, SITE_LINE, (t - S0) / SD);',
  'stroke(g, POWER, (t - L0) / LD);',
  'stroke(g, WAVE_A, (t - A0) / AD);',
  'stroke(g, WAVE_B, (t - A1) / AD);',
  'light(g, LX, LY, (t - DONE) / 0.25);',
];
const KEYW = /^(for|let|if)$/, CALL = /^(house|block|stroke|light|abs|push|forEach)$/;
const tokens = (s) => s.match(/'[^']*'|[A-Za-z_]\w*|\d+(\.\d+)?|\s+|./g);

// ---- The picture, in picture units (origin at the screen's centre) ----
const ROWS = 9, HALF = 14, LAST = 12, PX = 15.5, PY = 14, HSC = 0.44, FX = 0, FY = -116;
const BW = 34, BH = 22, CBX = -68, CBY = 46;
const SITE = { x0: CBX - 7, y0: CBY - 7, x1: CBX + 4 * BW + 7, y1: CBY + 2 * BH + 7 };
const PIC_W = 470, PIC_H = 250, APX = 27;
const HOUSE = [[-13, 27], [-13, 12], [0, 0], [13, 12], [13, 27], [-13, 27]];
const abs = Math.abs;
{ let n = 0; for (let r = 0; r < ROWS; r++) for (let c = -HALF; c <= HALF; c++) if (r < ROWS - 1 || abs(c) <= LAST) n++;
  if (n !== 257) throw new Error(`houses drawn: ${n}`); }   // one per 10,000 of 2.57 million households, as on the cover

// ---- Timing (s) ----
const TYPE0 = 0.02, TYPE1 = 0.6;
const H0 = 0.55, HD = 0.2, HS = (2.55 - H0) / 256;            // houses: first start, one house's stroke, stagger
const B0 = 2.85, BS = 0.12, BD = 0.16, S0 = 3.85, SD = 0.2;   // blocks, then the site outline
const L0 = 4.05, LD = 0.35, A0 = 4.45, A1 = 4.7, AD = 0.25, DONE = 5.0;
// the lit line by time: [start, line, softly lit lines]
const HOT = [[0.12, 0], [0.22, 1], [0.32, 2], [0.42, 3], [0.55, 5, [4]], [2.6, 6], [2.72, 7], [2.85, 9, [8]], [3.85, 10],
  [4.05, 11], [4.45, 12], [4.7, 13], [5.0, 14], [5.3, -1]];

// ---- Layouts (screen px). Portrait: everything that matters above y 880 (captions below). ----
const LAY = {
  P: { label: [18, 156, 26, 24], head: { x: 360, base: [248, 310], size: 60, one: false },
    card: [28, 332, 664, 192], code: 24, lh: 34, tab: [60, 538, 600, 336], bez: 22 },
  // 16:9: the label line at the top as in the other landscape scenes; the card and the tablet lifted so the tablet ends
  // above the words band (about y 530 to 660)
  L: { label: [40, 26, 22, 22], head: { x: 40, base: [112], size: 46, one: true },
    card: [40, 214, 596, 192], code: 24, lh: 34, tab: [668, 146, 572, 360], bez: 22 },
};

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (v) => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };
const win = (t, a, b) => smooth((t - a) / (b - a));

// draw the first fraction p of a polyline; returns the tip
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
const rectPts = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
const rrPts = (x, y, w, h, r) => { const p = [], arc = (cx, cy, a0) => { for (let i = 0; i <= 6; i++) { const a = a0 + i / 6 * Math.PI / 2; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } };
  arc(x + r, y + r, Math.PI); arc(x + w - r, y + r, -Math.PI / 2); arc(x + w - r, y + h - r, 0); arc(x + r, y + h - r, Math.PI / 2); p.push(p[0]); return p; };
const wave = (x0, x1, y, a) => { const p = []; for (let i = 0; i <= 24; i++) { const u = i / 24; p.push([x0 + (x1 - x0) * u, y - a * Math.sin(u * Math.PI * 2)]); } return p; };
const SITE_LINE = rectPts(SITE.x0, SITE.y0, SITE.x1 - SITE.x0, SITE.y1 - SITE.y0);
const POWER = [[0, CBY + 2 * BH], [0, SITE.y1 + 18]];
const WAVE_A = wave(-13, 13, APX - 4, 3), WAVE_B = wave(-13, 13, APX + 4, 3);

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
  // the lit line: a teal bar with a soft bloom, kept inside the card
  float dh = sdBox(fp, uHot);
  col += uTeal * uK.y * 0.10 * exp(-max(dh, 0.0) / 14.0) * step(dc, 0.0);
  if (dh < 0.0) col = mix(col, uTeal, 0.17 * uK.y);
  // the tablet's screen: fades in with its outline; the field's warmth grows as it is drawn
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

  // the drawing helpers the card's code calls; each moves the pen while it is mid-stroke
  let pen = null, drawn = 0, now = 0, LX = 0, LY = 0;
  const tipAt = (tip, p) => { if (p > 0 && p < 1) pen = tip; };
  function house(g, x, y, p) {
    if (p <= 0) return; const ox = FX + x, oy = FY + y;
    g.strokeStyle = AMBER; g.lineWidth = 1.5; tipAt(partial(g, HOUSE.map(([a, b]) => [ox + a * HSC, oy + b * HSC]), p), p);
    if (p >= 1) drawn++;
    const k = Math.round(x * 7 + y * 13), fl = 1 - 0.35 * win(now, DONE, DONE + 0.5) * (0.5 + 0.5 * Math.sin(now * (3 + (abs(k) % 11) * 0.4) + k * 2.399));
    const wl = clamp((p - 1) / 0.6, 0, 1);
    if (wl > 0) { g.globalAlpha = wl * fl; g.fillStyle = '#ffe08c'; g.fillRect(ox - 4.5 * HSC, oy + 13.5 * HSC, 9 * HSC, 8.5 * HSC); g.globalAlpha = 1; }
  }
  function block(g, x, y, p) {
    if (p <= 0) return; const bx = CBX + x, by = CBY + y, f = clamp((p - 1) / 0.8, 0, 1);
    if (f > 0) {
      g.globalAlpha = f; g.fillStyle = SLATE; g.fillRect(bx, by, BW, BH); g.fillStyle = 'rgba(255,200,87,0.18)'; g.fillRect(bx, by, BW, BH);
      g.fillStyle = AMBER; for (let wx = 0; wx < 4; wx++) for (let wy = 0; wy < 2; wy++) g.fillRect(bx + 5 + wx * 6.8, by + 7 + wy * 7, 3.8, 3.6);
      g.globalAlpha = 1;
    }
    g.strokeStyle = INK; g.lineWidth = 1.5; tipAt(partial(g, rectPts(bx, by, BW, BH), p), p);
  }
  function stroke(g, pts, p) {
    if (p <= 0) return;
    const site = pts === SITE_LINE, power = pts === POWER;
    g.strokeStyle = site ? 'rgba(244,241,232,0.6)' : AMBER; g.lineWidth = site ? 1 : power ? 4 : 3.2; tipAt(partial(g, pts, p), p);
  }
  function light(g, x, y, p) { U.uLight.value.set(x, y, U.uLight.value.z, smooth(p)); }

  let size = '', spacing = 0;
  function render(time, w, h) {
    const t = reduced ? meta.seconds : clamp(time, 0, meta.seconds), P = h >= w, L = P ? LAY.P : LAY.L;
    if (`${w}x${h}` !== size) {
      size = `${w}x${h}`; renderer.setSize(w, h, false); hud.width = w; hud.height = h; tex.dispose(); /* a new size needs new texture storage: three keeps the first size otherwise, and the 16:9 switch would stretch the old picture */ U.uRes.value.set(w, h);
      // the code never goes under its size: tighten the spacing a touch if the longest line would overrun the card
      g.font = `500 ${L.code}px ${MONO}`; const widest = Math.max(...CODE.map((s) => g.measureText(s).width)), room = L.card[2] - 40;
      spacing = widest > room ? -Math.min(1.2, (widest - room) / 42) : 0;
    }
    now = t; pen = null; drawn = 0;
    g.clearRect(0, 0, w, h); g.lineCap = 'round'; g.lineJoin = 'round';
    const [cx, cy, cw, ch] = L.card, [tx, ty, tw, th] = L.tab, bz = L.bez;
    const cardIn = reduced ? 1 : 0.6 + 0.4 * win(t, 0, 0.2), tabIn = reduced ? 1 : win(t, 0, 0.45);

    // ---- the label line ----
    g.textBaseline = 'top'; g.textAlign = 'left'; let lfs = L.label[2]; g.font = `400 ${lfs}px ${FONT}`;
    const lroom = P ? w - 2 * L.label[0] : 600, lw = g.measureText(LABEL).width;
    if (lw > lroom) { lfs = Math.max(L.label[3], Math.floor(lfs * lroom / lw * 10) / 10); g.font = `400 ${lfs}px ${FONT}`; }
    g.fillStyle = 'rgba(244,241,232,0.7)'; g.fillText(LABEL, L.label[0], L.label[1]);

    // ---- the code card: five lines in view, the lit one in the middle, fading above and below ----
    g.globalAlpha = cardIn; g.strokeStyle = 'rgba(95,208,197,0.55)'; g.lineWidth = 1.5;
    g.beginPath(); g.roundRect(cx + 0.5, cy + 0.5, cw - 1, ch - 1, 14); g.stroke();
    g.fillStyle = TEAL; g.fillRect(cx + 1, cy + 18, 3, ch - 36); g.globalAlpha = 1;
    let hot = -1, hotAt = 0, soft = [], centre = 2, from = 2;
    for (const [s, i, sf] of HOT) if (t >= s) { hot = i; hotAt = s; soft = sf || []; if (i >= 0) { from = centre; centre = clamp(i, 2, CODE.length - 3); } else from = centre; }
    const hotK = hot < 0 ? 0 : win(t, hotAt, hotAt + 0.08), scroll = from + (centre - from) * win(t, hotAt, hotAt + 0.22);
    const total = CODE.join('').length, chars = reduced ? total : Math.floor(win(t, TYPE0, TYPE1) * total);
    let used = 0, cursor = null, hotEnd = null; const midY = cy + ch / 2;
    g.save(); g.beginPath(); g.rect(cx + 2, cy + 2, cw - 4, ch - 4); g.clip();
    g.font = `500 ${L.code}px ${MONO}`; g.letterSpacing = `${spacing.toFixed(2)}px`; g.textBaseline = 'alphabetic';
    U.uHot.value.set(-10, -10, -10, -10);
    CODE.forEach((line, i) => {
      const shown = clamp(chars - used, 0, line.length); used += line.length;
      const d = i - scroll; if (abs(d) > 3.2) return;
      const y = midY + d * L.lh - L.lh / 2, base = y + L.lh * 0.72, x0 = cx + 22, fade = 1 - smooth((abs(d) - 1.4) / 1.3);
      const isHot = i === hot, isSoft = soft.includes(i), after = t >= DONE + 0.3;
      if (isHot) U.uHot.value.set(cx + 8, y + 1, cx + cw - 8, y + L.lh - 1);
      if (isSoft) { g.fillStyle = `rgba(95,208,197,${(0.07 * fade).toFixed(3)})`; g.fillRect(cx + 8, y + 1, cw - 16, L.lh - 2); }
      if (isHot) { g.fillStyle = TEAL; g.globalAlpha = hotK; g.fillRect(cx + 8, y + 4, 4, L.lh - 8); g.globalAlpha = 1; }
      let x = x0, n = 0; const dim = (t > TYPE1 && !isHot && !isSoft && !after ? 0.55 : 1) * fade;
      for (const tok of tokens(line) || []) {
        if (n >= shown) break; const part = tok.slice(0, shown - n); n += tok.length;
        let c = INK, a = 0.92;
        if (KEYW.test(tok)) c = TEAL; else if (CALL.test(tok)) { c = TEAL; a = 1; } else if (/^[A-Z][A-Z0-9_]*$/.test(tok)) { c = INK; a = 1; }
        else if (/^\d/.test(tok)) c = TEAL; else if (/^[^\w\s]$/.test(tok)) a = 0.6;
        if (isHot) a = Math.min(1, a + 0.3 * hotK);
        g.globalAlpha = a * dim; g.fillStyle = c; g.fillText(part, x, base); x += g.measureText(part).width;
      }
      g.globalAlpha = 1;
      if (isHot) hotEnd = [Math.min(x, cx + cw - 30), y + L.lh / 2];
      if (shown > 0 && shown < line.length) cursor = [x, y];
    });
    if (cursor && t < TYPE1 + 0.05) { g.fillStyle = TEAL; g.fillRect(cursor[0] + 2, cursor[1] + 6, L.code * 0.55, L.lh - 12); }
    g.letterSpacing = '0px'; g.restore();

    // ---- the tablet: a generic outline, 3 px ink, no brand ----
    const ox = tx + tw / 2, oy = ty + th / 2, sx = tx + bz, sy = ty + bz, sw = tw - 2 * bz, sh = th - 2 * bz, k = Math.min(sw / PIC_W, sh / PIC_H);
    g.strokeStyle = INK; g.lineWidth = 3;
    if (tabIn < 1) partial(g, rrPts(tx, ty, tw, th, 28), tabIn); else { g.beginPath(); g.roundRect(tx, ty, tw, th, 28); g.stroke(); }
    g.strokeStyle = 'rgba(244,241,232,0.35)'; g.lineWidth = 1.5; g.globalAlpha = win(t, 0.25, 0.5);
    g.beginPath(); g.roundRect(sx, sy, sw, sh, 6); g.stroke(); g.globalAlpha = 1;
    U.uTab.value.set(sx, sy, sx + sw, sy + sh);
    LX = tx + tw - bz / 2; LY = ty + th / 2; U.uLight.value.z = win(t, 0.2, 0.5);
    g.strokeStyle = `rgba(244,241,232,${(0.45 * win(t, 0.3, 0.5)).toFixed(3)})`; g.lineWidth = 1; g.beginPath(); g.arc(LX, LY, 4.5, 0, Math.PI * 2); g.stroke();

    // ---- the frame being drawn: the block shown on the card ----
    g.save(); g.beginPath(); g.rect(sx, sy, sw, sh); g.clip(); g.translate(ox, oy); g.scale(k, k);
    const houses = [], blocks = [];
    for (let r = 0; r < ROWS; r++)
      for (let c = -HALF; c <= HALF; c++)
        if (r < ROWS - 1 || abs(c) <= LAST)
          houses.push([c * PX, r * PY]);
    houses.forEach(([x, y], i) =>
      house(g, x, y, (t - H0 - i * HS) / HD));
    for (let i = 0; i < 8; i++)
      blocks.push([i % 4 * BW, (i >> 2) * BH]);
    blocks.forEach(([x, y], i) =>
      block(g, x, y, (t - B0 - i * BS) / BD));
    stroke(g, SITE_LINE, (t - S0) / SD);
    stroke(g, POWER, (t - L0) / LD);
    stroke(g, WAVE_A, (t - A0) / AD);
    stroke(g, WAVE_B, (t - A1) / AD);
    light(g, LX, LY, (t - DONE) / 0.25);
    g.restore();

    // ---- the thread: from the lit line to the pen tip, so the line visibly draws the stroke ----
    if (pen && hotEnd) {
      const px = ox + pen[0] * k, py = oy + pen[1] * k, ax = hotEnd[0] + 14, ay = hotEnd[1], ex = cx + cw - 2;
      g.save(); g.strokeStyle = TEAL; g.lineWidth = 2; g.globalAlpha = 0.75 * hotK; g.shadowColor = TEAL; g.shadowBlur = 8;
      g.setLineDash([2, 7]); g.lineDashOffset = -t * 60;
      g.beginPath(); g.moveTo(ax, ay); g.lineTo(ex, ay);
      if (P) g.bezierCurveTo(ex + 18, ay, ex + 18, ty - 8, px + (ex - px) * 0.35, ty + 8); else g.bezierCurveTo(ex + 30, ay, tx - 20, py, tx + 6, py);
      g.lineTo(px, py); g.stroke(); g.restore();
    }
    // ---- the frame is complete: one ring from the light, the card's edge brightens ----
    const ring = (t - DONE) / 0.9;
    if (ring > 0 && ring < 1) { g.strokeStyle = TEAL; g.globalAlpha = 0.8 * (1 - ring); g.lineWidth = 2; g.beginPath(); g.arc(LX, LY, 6 + ring * 46, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1; }
    { const f = win(t, DONE, DONE + 0.3); if (f > 0) { g.strokeStyle = TEAL; g.globalAlpha = 0.5 * f; g.lineWidth = 2; g.beginPath(); g.roundRect(cx + 0.5, cy + 0.5, cw - 1, ch - 1, 14); g.stroke(); g.globalAlpha = 1; } }

    // ---- the line pair ----
    const Hd = L.head; g.textBaseline = 'alphabetic'; g.font = `700 ${Hd.size}px ${FONT}`;
    const ins = reduced ? [1, 1] : [win(t, 1.8, 2.25), win(t, 4.15, 4.6)];
    if (Hd.one) {
      const wA = g.measureText(HEAD[0][0] + ' ').width; g.textAlign = 'left';
      HEAD.forEach(([s, c], i) => { g.globalAlpha = ins[i]; g.fillStyle = c; g.fillText(s, i ? Hd.x + wA : Hd.x, Hd.base[0] + (1 - ins[i]) * 16); });
    } else { g.textAlign = 'center'; HEAD.forEach(([s, c], i) => { g.globalAlpha = ins[i]; g.fillStyle = c; g.fillText(s, Hd.x, Hd.base[i] + (1 - ins[i]) * 20); }); }
    g.globalAlpha = 1;
    tex.needsUpdate = true;

    // ---- the glows ----
    const rowsDone = Math.max(0, Math.ceil(drawn / 29) - 1);
    U.uField.value.set(ox + (FX - HALF * PX - 13 * HSC) * k, oy + FY * k, ox + (FX + HALF * PX + 13 * HSC) * k, oy + (FY + rowsDone * PY + 27 * HSC) * k);
    U.uCard.value.set(cx, cy, cx + cw, cy + ch);
    U.uK.value.set(cardIn, hot >= 0 ? hotK : 0, win(t, 0.3, 0.7), drawn / 257 * (1 + 0.25 * win(t, DONE, DONE + 0.4)));
    if (pen) U.uPen.value.set(ox + pen[0] * k, oy + pen[1] * k, 0, 1); else U.uPen.value.w = 0;
    renderer.render(scene, camera);
  }
  return { render, dispose() { quad.dispose(); mat.dispose(); hudMat.dispose(); tex.dispose(); renderer.dispose(); } };
}
