// Film 1, beat 7, "Open source is energy policy" (8 s). Eight identical code cards are built side by side, line by
// line, each with its own small meter filling amber as it is built: every team paying again for the same thing. The
// count is the number of cards drawn, shown as "8 copies" and labelled an illustration (not a real-world figure; the
// count and its tag arrive together with the cards, 28 px, v0.2). Then
// the cards slide together into one teal shared card; the meters go dark but one. From the shared card teal lines run
// out to many small devices, which light as each line arrives. The words: "open source: built once, used everywhere".
// render(t) is a pure function of t; nothing random. WebGL through the THREE passed in: a ground shader (navy, vignette,
// the shared card's teal glow); a 2D canvas laid over as a texture carries the cards, meters, lines, devices and type.
// Teal only for the shared, open things; amber for the meters (energy); no coral, no racks, no people.
// A lab scene component (see ../harness.js). Apache-2.0. By the studio's scene-smith for c.productions-datacentres.
export const meta = {
  id: 'dc1-share-2',
  title: 'Open source is energy policy',
  beat: 'Beat 7 of film 1. Identical code cards, each with its own meter, are built side by side; they slide into one teal shared card and the meters go dark but one; the one card is shared out to many devices. "open source: built once, used everywhere".',
  seconds: 8,
  sources: [
    { title: 'Dinis Cruz, "Data centres are the wrong conversation", section "Open source is energy policy"', url: 'https://newsroom.sgit.ai/articles/data-centres-are-the-wrong-conversation.html' },
    { title: 'The film\'s treatment, beat 7: site/productions/data-centres/film1-treatment.md', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/dev/site/productions/data-centres/film1-treatment.md' },
  ],
};

// ---- Words (exactly as given) ----
const LABEL = 'Drawn by code · voice made by AI · sources on the page';
const LINE = 'open source: built once, used everywhere';           // the treatment's ON SCREEN, character for character
const OPEN = 'open source:';                                         // drawn in teal, the rest in ink
const COPIES = 8;                                                    // the number of cards drawn; an illustration, labelled so
const COUNT_A = `${COPIES} copies`, COUNT_B = ' → 1 shared', ILLUS = 'illustration';

// ---- The picture, in picture units: a 4 x 2 grid of cards, origin at the grid's top-left ----
const CW = 118, CH = 88, GAP = 18, MGAP = 8, MH = 8, PITCH = CH + MGAP + MH + 30;
const COLS = 4, ROWS = 2, GW = COLS * CW + (COLS - 1) * GAP, GH = ROWS * PITCH - 30;
const CARDS = [];
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) CARDS.push({ x: c * (CW + GAP), y: r * PITCH });
if (CARDS.length !== COPIES) throw new Error(`count: ${CARDS.length} cards drawn, label says ${COPIES}`);
const LEAD = 1;                                                      // the card whose meter stays lit
const MERGED = { w: 168, h: 125 }; MERGED.x = GW / 2 - MERGED.w / 2; MERGED.y = GH / 2 - (MERGED.h + MGAP + MH) / 2;
// the code on every card: the same lines (indent, length as fractions of the card's inner width)
const CODE = [[0, 0.62], [0.12, 0.78], [0.24, 0.5], [0.12, 0.66], [0, 0.3]];

// ---- Timing (s) ----
const T = { cards: 0.0, build: [0.45, 2.7], count: 0.0, merge: [3.2, 4.4], shared: 4.15, share: [4.5, 6.3], line: 5.0 };

// ---- Layouts (screen px). grid: where the grid's origin lands and its scale; devices: screen positions and kinds ----
// Landscape: the key picture in x 352 to 928; everything that matters above the captions' band (y 530 to 660).
// Portrait: nothing that matters in y 880 to 1100.
const LAY = {
  L: { label: { y: 16, size: 24 }, line: { cx: 640, base: 104, size: 40, maxW: 900 },
    grid: { x: 640 - GW / 2, y: 166, s: 1 }, count: { cx: 640, y: 488, size: 30 },
    devices: [
      ['phone', 190, 170], ['tablet', 268, 205], ['laptop', 168, 280], ['phone', 290, 318], ['tablet', 200, 390], ['laptop', 285, 430],
      ['phone', 1090, 170], ['laptop', 1000, 205], ['tablet', 1110, 285], ['phone', 990, 320], ['laptop', 1095, 395], ['tablet', 1000, 430],
    ] },
  P: { label: { y: 18, size: 26 }, line: { cx: 360, base: 160, size: 46, maxW: 620 },
    grid: { x: 360 - GW * 1.2 / 2, y: 430, s: 1.2 }, count: { cx: 360, y: 790, size: 32 },
    devices: [
      ['phone', 70, 268], ['laptop', 185, 268], ['tablet', 305, 262], ['phone', 415, 268], ['laptop', 530, 268], ['tablet', 650, 262],
      ['laptop', 62, 345], ['tablet', 178, 345], ['phone', 292, 350], ['laptop', 420, 345], ['phone', 540, 350], ['tablet', 652, 345],
    ] },
};
const DEV_SIZE = { phone: [24, 42], tablet: [40, 54], laptop: [58, 38] };

const NAVY0 = '#0b1420', NAVY1 = '#12263a', INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5', SLATE = '#33496a';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (v) => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };
const ease = (v) => { v = clamp(v, 0, 1); return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; };
const lerp = (a, b, k) => a + (b - a) * k;
const ink = (a) => `rgba(244,241,232,${clamp(a, 0, 1).toFixed(3)})`;
const teal = (a) => `rgba(95,208,197,${clamp(a, 0, 1).toFixed(3)})`;
const amber = (a) => `rgba(255,200,87,${clamp(a, 0, 1).toFixed(3)})`;
const mix = (a, b, k) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b);
  return A.map((v, i) => Math.round(lerp(v, B[i], k))); };

export async function create({ canvas, THREE, reduced }) {
  try { await Promise.all([document.fonts.load(`700 40px Inter`), document.fonts.load(`400 24px Inter`)]); } catch (e) { /* the fallback sans */ }
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor(NAVY0, 1);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene(), quad = new THREE.PlaneGeometry(2, 2);
  const v3 = (hex) => new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));

  // the ground: navy, a soft vignette, the shared card's teal glow, a fixed dither
  const U = { uRes: { value: new THREE.Vector2(1280, 720) }, uGlow: { value: new THREE.Vector3(640, 300, 0) },
    uN0: { value: v3(NAVY0) }, uN1: { value: v3(NAVY1) }, uTeal: { value: v3(TEAL) } };
  const mat = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; uniform vec2 uRes; uniform vec3 uGlow, uN0, uN1, uTeal;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() { vec2 fp = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec3 col = mix(uN0, uN1, smoothstep(0.0, 1.0, fp.y / uRes.y));
  float vig = length((fp / uRes - 0.5) * vec2(1.0, 0.85)); col *= 1.0 - 0.3 * smoothstep(0.3, 0.85, vig);
  float d = length((fp - uGlow.xy) / vec2(1.25, 1.0));
  col += uTeal * uGlow.z * (0.10 * exp(-d / 90.0) + 0.05 * exp(-d / 260.0));
  col += (hash(fp) - 0.5) / 255.0; gl_FragColor = vec4(col, 1.0); }` });
  const bg = new THREE.Mesh(quad, mat); bg.frustumCulled = false; bg.renderOrder = 0; scene.add(bg);

  const hud = document.createElement('canvas'), g = hud.getContext('2d'), tex = new THREE.CanvasTexture(hud);
  tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const hudMat = new THREE.ShaderMaterial({ uniforms: { map: { value: tex } }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = texture2D(map, vUv); }' });
  const hudMesh = new THREE.Mesh(quad, hudMat); hudMesh.frustumCulled = false; hudMesh.renderOrder = 1; scene.add(hudMesh);

  const rrect = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const wrap = (text, maxW) => { const out = []; let cur = '';
    for (const wd of text.split(' ')) { const s = cur ? `${cur} ${wd}` : wd; if (cur && g.measureText(s).width > maxW) { out.push(cur); cur = wd; } else cur = s; }
    if (cur) out.push(cur); return out; };

  // one card at (x, y) of size (w, h), screen px: body, outline, code lines built to fraction b; k = 0 slate copy, 1 teal shared
  function card(x, y, w, h, b, k, a) {
    if (a <= 0.001) return;
    const body = mix('#1a2c44', '#123a3c', k), edge = mix(INK, TEAL, k);
    g.globalAlpha = a;
    if (k > 0.01) { g.shadowColor = teal(0.55 * k); g.shadowBlur = 26 * k; }
    rrect(x, y, w, h, 8); g.fillStyle = `rgb(${body})`; g.fill(); g.shadowBlur = 0;
    g.lineWidth = 2; g.strokeStyle = `rgba(${edge},${lerp(0.75, 1, k)})`; g.stroke();
    // the window's three dots, then the code lines
    for (let i = 0; i < 3; i++) { g.fillStyle = `rgba(${edge},0.55)`; g.beginPath(); g.arc(x + 11 + i * 9, y + 10, 2.4, 0, 7); g.fill(); }
    const ix = x + 11, iw = w - 22, top = y + 22, lh = (h - 30) / CODE.length, th = Math.max(3, lh * 0.36);
    CODE.forEach(([ind, len], i) => { const f = clamp(b * CODE.length - i, 0, 1); if (f <= 0) return;
      g.fillStyle = `rgba(${mix(INK, '#c9fff8', k)},${lerp(0.55, 0.9, k)})`;
      rrect(ix + ind * iw, top + i * lh + (lh - th) / 2, len * iw * f, th, th / 2); g.fill(); });
    g.globalAlpha = 1;
  }
  // a meter under a card: an outline, an amber fill (lit = how bright)
  function meter(x, y, w, h, fill, lit, a) {
    if (a <= 0.001) return;
    g.globalAlpha = a; rrect(x, y, w, h, h / 2); g.fillStyle = 'rgba(11,20,32,0.9)'; g.fill();
    if (fill > 0) { if (lit > 0.3) { g.shadowColor = amber(0.7 * lit); g.shadowBlur = 10 * lit; }
      rrect(x, y, Math.max(h, w * fill), h, h / 2); g.fillStyle = lit > 0.02 ? `rgba(${mix(SLATE, AMBER, lit)},1)` : `rgb(${mix(SLATE, AMBER, 0)})`; g.fill(); g.shadowBlur = 0; }
    rrect(x, y, w, h, h / 2); g.lineWidth = 1.5; g.strokeStyle = ink(0.45); g.stroke(); g.globalAlpha = 1;
  }
  // a small generic device: dark body, ink outline, a screen lit teal by `on`
  function device(kind, cx, cy, on, a, s) {
    const [w0, h0] = DEV_SIZE[kind], w = w0 * s, h = h0 * s; g.globalAlpha = a;
    if (kind === 'laptop') {
      const x = cx - w / 2, y = cy - h / 2 - 4 * s;
      if (on > 0.02) { g.shadowColor = teal(0.8 * on); g.shadowBlur = 18 * on; }
      rrect(x, y, w, h, 4 * s); g.fillStyle = `rgb(${mix('#16263a', TEAL, 0.78 * on)})`; g.fill(); g.shadowBlur = 0;
      g.lineWidth = 2; g.strokeStyle = ink(0.8); g.stroke();
      g.beginPath(); g.moveTo(x - 7 * s, y + h + 6 * s); g.lineTo(x + w + 7 * s, y + h + 6 * s); g.lineWidth = 3 * s; g.strokeStyle = ink(0.8); g.lineCap = 'round'; g.stroke(); g.lineCap = 'butt';
    } else {
      const x = cx - w / 2, y = cy - h / 2, r = (kind === 'phone' ? 5 : 6) * s;
      rrect(x, y, w, h, r); g.fillStyle = '#16263a'; g.fill();
      const ins = (kind === 'phone' ? 3 : 4) * s;
      if (on > 0.02) { g.shadowColor = teal(0.8 * on); g.shadowBlur = 18 * on; }
      rrect(x + ins, y + ins + 2 * s, w - 2 * ins, h - 2 * ins - 6 * s, 2 * s); g.fillStyle = `rgb(${mix('#16263a', TEAL, 0.78 * on)})`; g.fill(); g.shadowBlur = 0;
      rrect(x, y, w, h, r); g.lineWidth = 2; g.strokeStyle = ink(0.8); g.stroke();
    }
    g.globalAlpha = 1;
  }

  let size = '';
  const boxes = {};
  function render(time, w, h) {
    const t = reduced ? meta.seconds : clamp(time, 0, meta.seconds), L = h > w ? LAY.P : LAY.L, G = L.grid, s = G.s;
    U.uRes.value.set(w, h);
    if (`${w}x${h}` !== size) { size = `${w}x${h}`; renderer.setSize(w, h, false); hud.width = w; hud.height = h; tex.dispose(); /* a new size needs new texture storage: three keeps the first size otherwise, and the switch of orientation would stretch the old picture */ }
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.textBaseline = 'alphabetic'; g.letterSpacing = '0px';
    const X = (u) => G.x + u * s, Y = (u) => G.y + u * s;

    const appear = smooth((t - T.cards) / 0.5), m = ease((t - T.merge[0]) / (T.merge[1] - T.merge[0]));
    const shared = smooth((t - T.shared) / 0.5);
    const mx = X(MERGED.x), my = Y(MERGED.y), mw = MERGED.w * s, mh = MERGED.h * s;
    U.uGlow.value.set(mx + mw / 2, my + mh / 2, shared * (0.9 + 0.1 * Math.sin(t * 3)));

    // ---- the share: teal lines from the shared card out to the devices, drawn on as the share runs ----
    const D = L.devices, sh = (t - T.share[0]) / (T.share[1] - T.share[0]);
    const order = D.map((d, i) => [i, Math.hypot(d[1] - (mx + mw / 2), d[2] - (my + mh / 2))]).sort((a, b) => a[1] - b[1]).map(([i]) => i);
    const ds = h > w ? 1.15 : 1;
    D.forEach(([kind, dx, dy], i) => {
      const rank = order.indexOf(i), k0 = rank / D.length * 0.55, f = ease((sh - k0) / 0.42);
      const sx = mx + mw / 2, sy = my + mh / 2, cx = (sx + dx) / 2 + (dy - sy) * 0.12, cy = (sy + dy) / 2 - Math.abs(dx - sx) * 0.08;
      const pt = (u) => [(1 - u) * (1 - u) * sx + 2 * (1 - u) * u * cx + u * u * dx, (1 - u) * (1 - u) * sy + 2 * (1 - u) * u * cy + u * u * dy];
      if (f > 0) {
        g.beginPath(); for (let j = 0; j <= 40; j++) { const [x, y] = pt(f * j / 40); j ? g.lineTo(x, y) : g.moveTo(x, y); }
        g.lineWidth = 2; g.strokeStyle = teal(0.55); g.stroke();
        // a small pulse runs along the line, again and again once it is there
        const u = f < 1 ? f : ((t - T.share[0] - rank * 0.13) * 0.45) % 1, [px, py] = pt(u);
        const pa = f < 1 ? 1 : 0.75 * Math.sin(Math.PI * u);
        const gr = g.createRadialGradient(px, py, 0, px, py, 10); gr.addColorStop(0, teal(0.9 * pa)); gr.addColorStop(1, teal(0));
        g.fillStyle = gr; g.fillRect(px - 10, py - 10, 20, 20);
      }
      const on = smooth((sh - k0 - 0.4) / 0.12), a = smooth((t - 3.6) / 0.6) * 0.6 + 0.4 * on;
      device(kind, dx, dy, on, a * smooth((t - 3.4) / 0.4), ds);
    });

    // ---- the cards and their meters: built side by side, then slid together into one ----
    const order2 = CARDS.map((_, i) => i).filter((i) => i !== LEAD).concat([LEAD]);         // the lead card drawn last, on top
    for (const i of order2) {
      const C = CARDS[i], b = clamp((t - T.build[0] - i * 0.05) / (T.build[1] - T.build[0] - 0.35), 0, 1);
      const x = lerp(X(C.x), mx, m), y = lerp(Y(C.y), my, m), cw = lerp(CW * s, mw, m), ch = lerp(CH * s, mh, m);
      const lead = i === LEAD, k = lead ? shared : 0;
      const a = appear * (lead ? 1 : 1 - smooth((m - 0.82) / 0.18));
      card(x, y, cw, ch, b, k, a);
      // the meters: all amber while building; at the merge, every one but the lead's goes dark
      const dark = lead ? 0 : smooth((t - T.merge[0] + 0.1) / 0.45), lit = (1 - dark) * (lead ? 1 : 1);
      meter(x, y + ch + MGAP * s, cw, MH * s, b, lit * (b > 0 ? 1 : 0), a);
    }
    boxes.grid = { x0: X(0), y0: Y(0), x1: X(GW), y1: Y(GH) };

    // ---- the count: the cards drawn, labelled an illustration ----
    { const Cn = L.count, ca = smooth((t - T.count) / 0.5), cb = smooth((t - T.merge[1] + 0.25) / 0.4);
      g.font = `700 ${Cn.size}px ${FONT}`; const wa = g.measureText(COUNT_A).width, wb = g.measureText(COUNT_B).width;
      g.font = `600 28px ${FONT}`; const wi = g.measureText(ILLUS).width;
      const total = wa + wb + 16 + wi, x0 = Cn.cx - lerp(wa + 16 + wi, total, cb) / 2;
      g.textAlign = 'left'; g.font = `700 ${Cn.size}px ${FONT}`;
      g.fillStyle = ink(0.95 * ca); g.fillText(COUNT_A, x0, Cn.y);
      g.fillStyle = teal(cb); g.fillText(COUNT_B, x0 + wa, Cn.y);
      // v0.2 (audience panel): the count and the tag arrive together with the cards; the tag is legible (28 px, near-full ink)
      g.font = `600 28px ${FONT}`; g.fillStyle = ink(0.95 * ca); g.fillText(ILLUS, x0 + wa + lerp(0, wb, cb) + 16, Cn.y);
      boxes.count = { x0, x1: x0 + total, top: Cn.y - Cn.size * 0.75, bottom: Cn.y + Cn.size * 0.25 }; }

    // ---- type: the label line, then the on-screen line ----
    g.font = `400 ${L.label.size}px ${FONT}`; g.textAlign = 'center'; g.fillStyle = ink(0.7); g.fillText(LABEL, w / 2, L.label.y + L.label.size * 0.8);
    { const S = L.line, la = smooth((t - T.line) / 0.6); g.font = `700 ${S.size}px ${FONT}`;
      const ls = wrap(LINE, S.maxW), lh = S.size * 1.2; g.textAlign = 'left';
      ls.forEach((ln, i) => { const a = smooth((t - T.line - 0.12 * i) / 0.6), y = S.base + i * lh + 14 * (1 - a), x = S.cx - g.measureText(ln).width / 2;
        if (ln.startsWith(OPEN)) { g.fillStyle = teal(a); g.fillText(OPEN, x, y); g.fillStyle = ink(a); g.fillText(ln.slice(OPEN.length), x + g.measureText(OPEN).width, y); }
        else { g.fillStyle = ink(a); g.fillText(ln, x, y); } });
      boxes.line = { top: S.base - S.size * 0.75, bottom: S.base + (ls.length - 1) * lh + S.size * 0.25, lines: ls.length, alpha: la }; }

    tex.needsUpdate = true;
    renderer.render(scene, camera);
  }
  return { render, get boxes() { return boxes; }, dispose() { quad.dispose(); mat.dispose(); hudMat.dispose(); tex.dispose(); renderer.dispose(); } };
}
