// SGit film 1, beat 5: side by side with Git, drawn on the two-sided frame itself (design.md section 4).
// Each row's label sits on the edge; Git's answer is a chip to the left, SGit's to the right. The side that wins the row
// lights, the other dims to 50%, and a small light flies from the winning chip to that side's tally at the top.
// Rows 1 to 3 go to Git (0 to 8 s), rows 4 to 6 to SGit (8 to 17 s), so the tallies end level: three and three.
// Then the six tally lights fall into one folder that spans the edge and become files: Git's with a drawn branch glyph,
// SGit's with the vault drawer, which shuts (amber for its moment of locking). "Use both, in one folder."
// Everything is drawn in pixels to one 2D canvas, shown on a full-frame quad under an orthographic camera.
// A lab scene component (see ../harness.js). render(t) is a pure function of t. Apache-2.0. By a scene-smith of c.productions-sgit.
export const meta = {
  id: 'sgit-vs-git',
  title: 'SGit: side by side with Git',
  beat: 'Beat 5: the table on the edge, Git lit for three rows, SGit for three; the tallies end level and fall into one folder: use both.',
  seconds: 24,
  sources: [
    { title: 'S10 Why SGit (where git wins first; the split recommended)', url: 'https://sgit.ai/why/index.md' },
    { title: 'S4 SGit for Git users', url: 'https://sgit.ai/docs/sgit-for-git-users.md' },
    { title: 'S2 sgit.ai llms.txt', url: 'https://sgit.ai/llms.txt' },
    { title: 'S5 The two-branch model', url: 'https://sgit.ai/docs/two-branch-model.md' },
  ],
};

// The words, exactly as the brief allows them (branches row as corrected by c.sgit, 5 Dec 2026).
const ROWS = [
  { label: 'performance', git: '20 years of optimisation', sgit: 'built for documents and code-sized files', win: 'git', ig: 'gauge', is: 'page' },
  { label: 'history tools', git: 'bisect, blame, rebase', sgit: 'log, diff, revert', win: 'git', ig: 'histMany', is: 'histFew' },
  { label: 'lost password', git: 'reset it', sgit: 'no reset', win: 'git', ig: 'reset', is: 'noreset', failS: true },
  { label: 'host breached', git: 'your content', sgit: 'encrypted data, sizes, timing', win: 'sgit', ig: 'note', is: 'block', failG: true },
  { label: 'branches', git: 'branches you create', sgit: 'a private branch per clone, always', win: 'sgit', ig: 'branchesLocal', is: 'private' },
  { label: 'change without write access', git: 'fork and pull request', sgit: 'a diff, no credential', win: 'sgit', ig: 'fork', is: 'diff' },
];
const HEAD_GIT = 'Git', HEAD_SGIT = 'SGit', LINE = 'Use both, in one folder.';

// Timing (seconds)
const T = {
  appear: [-1.0, 2.3, 4.6, 8.5, 11.0, 13.5],
  lit: [0.7, 3.2, 5.5, 9.4, 11.9, 14.4],
  g1Out: [7.6, 8.3], g2Out: [16.8, 17.4],
  folder: [17.2, 18.4], fly0: 17.5, flyStep: 0.12, flyDur: 0.8,
  badge: 18.9, badgeStep: 0.1, line: [19.8, 20.6], pulseG: 21.6, pulseS: 22.6, still: 23.2,
};

const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const INK = '#f4f1e8', TEAL = '#5fd0c5', AMBER = '#ffc857', CORAL = '#ff6b5e', NAVY = '#0b1420', NAVY2 = '#12263a';
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const s5 = (x) => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k;
const backOut = (x) => { x = clamp(x); const c = 1.6, u = x - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
const ramp = (t, a, d) => s5((t - a) / d);
const bump = (t, c, w) => Math.exp(-Math.pow((t - c) / w, 2));
function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// Layouts in pixels, one per orientation.
const LAY = {
  land: { W: 1280, H: 720, E: 640, headY: 66, rowsBand: [116, 566], gapE: 22, maxText: 330, rowGap: 26,
    folder: [360, 262, 920, 520], tabW: 150, lineY: 176, lineSize: 44,
    cardW: 74, cardH: 96, cards: [[420, 392], [500, 404], [580, 388], [700, 400], [780, 388], [860, 404]] },
  port: { W: 720, H: 1280, E: 360, headY: 236, rowsBand: [300, 990], gapE: 12, maxText: 250, rowGap: 34,
    folder: [56, 560, 664, 860], tabW: 160, lineY: 452, lineSize: 44,
    cardW: 76, cardH: 100, cards: [[128, 704], [213, 716], [298, 700], [422, 712], [507, 700], [592, 716]] },
};
const CH = { labelSize: 26, labelH: 38, chipSize: 28, lineH: 34, pad: 14, icon: 30, iconGap: 10, chipGapV: 8 };

export async function create({ canvas, THREE, reduced }) {
  const rnd = prng(5122026);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, -1, 1);
  const cv = document.createElement('canvas'); cv.width = 1280; cv.height = 720; const g = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const geo = new THREE.PlaneGeometry(1, 1), mat = new THREE.MeshBasicMaterial({ map: tex });
  scene.add(new THREE.Mesh(geo, mat));

  // static runs for the sealed-block icon and ragged text lines on cards: seeded once
  const staticRuns = []; for (let r = 0; r < 4; r++) { let x = 0; const row = []; while (x < 1) { const w = 0.08 + rnd() * 0.3; row.push([x, Math.min(w, 1 - x), 0.25 + rnd() * 0.75]); x += w + 0.04 + rnd() * 0.08; } staticRuns.push(row); }
  const cardLines = LAY.land.cards.map(() => [0, 1, 2, 3].map(() => 0.45 + rnd() * 0.5));

  // measuring and wrapping
  const font = (w, px) => `${w} ${px}px ${FONT}`;
  const measure = (text, f) => { g.font = f; return g.measureText(text).width; };
  const wrap = (text, f, max) => { const words = text.split(' '), out = []; let cur = '';
    for (const w of words) { const nx = cur ? cur + ' ' + w : w; if (cur && measure(nx, f) > max) { out.push(cur); cur = w; } else cur = nx; }
    if (cur) out.push(cur); return out; };

  // per orientation: row geometry (label centre y, chip box, wrapped lines)
  const chipFont = font(500, CH.chipSize), labelFont = font(600, CH.labelSize);
  const geomFor = (L) => {
    const rows = ROWS.map((r) => { const gl = wrap(r.git, chipFont, L.maxText), sl = wrap(r.sgit, chipFont, L.maxText);
      const tw = (ls) => Math.max(...ls.map((s) => measure(s, chipFont)));
      const lines = Math.max(gl.length, sl.length), chipH = lines * CH.lineH + 22;
      return { r, gl, sl, gw: tw(gl) + CH.pad * 2 + CH.icon + CH.iconGap, sw: tw(sl) + CH.pad * 2 + CH.icon + CH.iconGap, chipH, h: CH.labelH + CH.chipGapV + chipH,
        lw: measure(r.label, labelFont) + 30 }; });
    for (const grp of [[0, 1, 2], [3, 4, 5]]) { const total = grp.reduce((s, i) => s + rows[i].h, 0) + L.rowGap * 2;
      let y = (L.rowsBand[0] + L.rowsBand[1]) / 2 - total / 2; for (const i of grp) { rows[i].top = y; y += rows[i].h + L.rowGap; } }
    return rows; };
  const GEOM = { land: geomFor(LAY.land), port: geomFor(LAY.port) };
  const headW = { git: measure(HEAD_GIT, font(700, 30)), sgit: measure(HEAD_SGIT, font(700, 30)) };

  // ---- small drawn pictures (30 px box), stroke colour c ----
  const dot = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
  const seg = (pts, c, lw = 2.5) => { g.strokeStyle = c; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
  const arrowArc = (x, y, r, a0, a1, c) => { g.strokeStyle = c; g.lineWidth = 2.5; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, r, a0, a1); g.stroke();
    const ex = x + Math.cos(a1) * r, ey = y + Math.sin(a1) * r, tx = -Math.sin(a1), ty = Math.cos(a1);
    seg([[ex + tx * 6 - Math.cos(a1) * 4, ey + ty * 6 - Math.sin(a1) * 4], [ex, ey], [ex + tx * 1 + Math.cos(a1) * 6, ey + ty * 1 + Math.sin(a1) * 6]], c); };
  const block = (x, y, s, c, a = 1) => { const h = s / 2; g.fillStyle = NAVY2; g.strokeStyle = c; g.lineWidth = 2; g.beginPath(); g.roundRect(x - h, y - h, s, s, 4); g.fill(); g.stroke();
    seg([[x - h, y - h + s / 3], [x + h, y - h + s / 3]], c, 1.5);
    staticRuns.slice(0, 3).forEach((row, ri) => row.forEach(([rx, rw, k]) => { g.fillStyle = rgba(TEAL, k * a); g.fillRect(x - h + 3 + rx * (s - 6), y - h + s / 3 + 4 + ri * (s * 0.18), rw * (s - 6), s * 0.1); })); };
  const ICON = {
    gauge: (x, y, c) => { g.strokeStyle = c; g.lineWidth = 2.5; g.lineCap = 'round'; g.beginPath(); g.arc(x, y + 5, 12, Math.PI * 0.95, Math.PI * 2.05); g.stroke();
      const a = Math.PI * 1.9; seg([[x, y + 5], [x + Math.cos(a) * 10, y + 5 + Math.sin(a) * 10]], c); dot(x, y + 5, 2.5, c); },
    page: (x, y, c) => { seg([[x - 9, y - 12], [x + 4, y - 12], [x + 9, y - 7], [x + 9, y + 12], [x - 9, y + 12], [x - 9, y - 12]], c, 2.2); seg([[x + 4, y - 12], [x + 4, y - 7], [x + 9, y - 7]], c, 1.6);
      [-3, 2, 7].forEach((dy, i) => seg([[x - 5, y + dy], [x + (i === 2 ? 1 : 5), y + dy]], c, 1.6)); },
    histMany: (x, y, c) => { seg([[x - 14, y + 6], [x + 14, y + 6]], c, 2); g.strokeStyle = c; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 7, y + 6); g.quadraticCurveTo(x - 5, y - 7, x + 2, y - 7); g.lineTo(x + 6, y - 7); g.quadraticCurveTo(x + 11, y - 7, x + 12, y + 6); g.stroke();
      [-13, -7, 0, 6, 13].forEach((dx) => dot(x + dx, y + 6, 2.6, c)); dot(x + 1, y - 7, 2.6, c); dot(x + 7, y - 7, 2.6, c); },
    histFew: (x, y, c) => { seg([[x - 13, y], [x + 13, y]], c, 2); [-11, 0, 11].forEach((dx) => dot(x + dx, y, 3, c)); },
    reset: (x, y, c) => arrowArc(x, y, 10, -Math.PI * 0.35, Math.PI * 1.35, c),
    noreset: (x, y, c) => { g.strokeStyle = c; g.lineWidth = 2.5; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, 10, -Math.PI * 0.2, Math.PI * 0.7); g.stroke(); g.beginPath(); g.arc(x, y, 10, Math.PI * 0.95, Math.PI * 1.5); g.stroke(); seg([[x - 12, y + 12], [x + 12, y - 12]], c, 2.5); },
    note: (x, y, c) => { seg([[x - 10, y - 12], [x + 10, y - 12], [x + 10, y + 12], [x - 10, y + 12], [x - 10, y - 12]], c, 2.2); [-5, 0, 5].forEach((dy, i) => seg([[x - 6, y + dy], [x + (i === 1 ? 2 : 6), y + dy]], c, 1.8)); },
    block: (x, y, c, a) => block(x, y, 26, c, a),
    branchesLocal: (x, y, c) => { seg([[x - 12, y + 9], [x + 12, y + 9]], c, 2); [[-6, -2], [4, -9]].forEach(([bx, by]) => { g.strokeStyle = c; g.lineWidth = 2; g.beginPath(); g.moveTo(x + bx - 4, y + 9); g.quadraticCurveTo(x + bx - 2, y + by, x + bx + 6, y + by); g.stroke(); dot(x + bx + 7, y + by, 2.6, c); });
      [-12, 12].forEach((dx) => dot(x + dx, y + 9, 2.6, c)); },
    private: (x, y, c) => { [-9, 0, 9].forEach((dy) => { seg([[x - 11, y + dy], [x + 11, y + dy]], c, 2); dot(x - 12, y + dy, 2.6, c); dot(x + 12, y + dy, 2.6, c); }); },
    fork: (x, y, c) => { seg([[x, y + 12], [x, y + 2], [x - 9, y - 9]], c, 2.2); seg([[x, y + 2], [x + 9, y - 9]], c, 2.2); dot(x, y + 12, 2.8, c); dot(x - 9, y - 10, 2.8, c); dot(x + 9, y - 10, 2.8, c); },
    diff: (x, y, c) => { seg([[x - 3, y - 6], [x + 12, y - 6]], c, 2.2); seg([[x - 3, y + 6], [x + 12, y + 6]], c, 2.2); seg([[x - 13, y - 6], [x - 7, y - 6]], c, 2); seg([[x - 10, y - 9], [x - 10, y - 3]], c, 2); seg([[x - 13, y + 6], [x - 7, y + 6]], c, 2); },
  };
  const branchGlyph = (x, y, c, p = 1) => { g.save(); g.strokeStyle = c; g.lineWidth = 2.4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x - 6, y + 10); g.lineTo(x - 6, y + 10 - 20 * clamp(p * 2)); g.stroke();
    if (p > 0.5) { const q = clamp((p - 0.5) * 2); g.beginPath(); g.moveTo(x - 6, y + 4); g.quadraticCurveTo(x - 6, y - 4, lerp(x - 6, x + 6, q), lerp(y + 4, y - 5, q)); g.stroke(); }
    dot(x - 6, y + 10, 3, c); if (p > 0.45) dot(x - 6, y - 10, 3, c); if (p > 0.95) dot(x + 6, y - 5, 3, c); g.restore(); };
  const drawer = (x, y, c, shut, flash) => { const col = flash > 0.01 ? AMBER : c; g.save(); g.globalAlpha *= 1; g.strokeStyle = col; g.lineWidth = 2.2;
    g.beginPath(); g.roundRect(x - 13, y - 10, 26, 20, 3); g.stroke(); const out = (1 - shut) * 9;
    g.fillStyle = NAVY2; g.beginPath(); g.roundRect(x - 10, y - 5 + out, 20, 11, 2); g.fill(); g.stroke(); seg([[x - 4, y + 1 + out], [x + 4, y + 1 + out]], col, 2); g.restore(); };

  const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

  // one row: label on the edge, two chips; k = appear progress, lit = lighting progress
  const drawRow = (L, R, t, i, gy, ga) => {
    const a0 = T.appear[i], tl = T.lit[i], k = ramp(t, a0, 0.55), lit = ramp(t, tl, 0.4), E = L.E, top = R.top + gy;
    if (k <= 0 || ga <= 0) return;
    const ly = top + CH.labelH / 2, cy0 = top + CH.labelH + CH.chipGapV, cyM = cy0 + R.chipH / 2;
    // label pill on the edge
    g.save(); g.globalAlpha = ga * clamp(k * 1.6);
    g.fillStyle = rgba(NAVY, 0.96); rr(E - R.lw / 2, ly - CH.labelH / 2, R.lw, CH.labelH, CH.labelH / 2); g.fill();
    g.strokeStyle = rgba(INK, 0.28); g.lineWidth = 1.5; g.stroke();
    g.font = labelFont; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = rgba(INK, 0.9); g.fillText(R.r.label, E, ly + 1); g.restore();
    // chips
    for (const side of ['git', 'sgit']) {
      const isG = side === 'git', win = R.r.win === side, w = isG ? R.gw : R.sw, dx = (1 - k) * 34 * (isG ? 1 : -1);
      const x0 = isG ? E - L.gapE - w + dx : E + L.gapE + dx, base = isG ? INK : TEAL;
      const fail = isG ? R.r.failG : R.r.failS, edgeCol = fail ? CORAL : base;
      const alpha = ga * k * (win ? lerp(0.75, 1, lit) : lerp(0.75, 0.5, lit));
      g.save(); g.globalAlpha = alpha;
      if (win && lit > 0) { g.shadowColor = rgba(base, 0.55 * lit); g.shadowBlur = 22 * lit; }
      g.fillStyle = rgba(NAVY2, 0.94); rr(x0, cy0, w, R.chipH, 12); g.fill();
      g.shadowBlur = 0; g.strokeStyle = rgba(edgeCol, win ? lerp(0.45, 1, lit) : lerp(0.45, 0.6, lit)); g.lineWidth = 2; g.stroke();
      // the light sweeps out from the edge across the winning chip
      if (win && lit > 0 && lit < 1) { g.save(); rr(x0, cy0, w, R.chipH, 12); g.clip(); const p = ramp(t, tl, 0.55), bx = isG ? lerp(x0 + w, x0 - 60, p) : lerp(x0, x0 + w + 60, p);
        const gr = g.createLinearGradient(bx - 60, 0, bx + 60, 0); gr.addColorStop(0, rgba(base, 0)); gr.addColorStop(0.5, rgba(base, 0.28)); gr.addColorStop(1, rgba(base, 0));
        g.fillStyle = gr; g.fillRect(x0, cy0, w, R.chipH); g.restore(); }
      const icx = isG ? x0 + w - CH.pad - CH.icon / 2 : x0 + CH.pad + CH.icon / 2;
      const ic = fail ? CORAL : (win ? base : rgba(base, 0.9));
      ICON[isG ? R.r.ig : R.r.is](icx, cyM, ic, 1);
      const lines = isG ? R.gl : R.sl, tx = isG ? icx - CH.icon / 2 - CH.iconGap : icx + CH.icon / 2 + CH.iconGap;
      g.font = chipFont; g.textAlign = isG ? 'right' : 'left'; g.textBaseline = 'middle'; g.fillStyle = INK;
      const ty0 = cyM - (lines.length - 1) * CH.lineH / 2; lines.forEach((s, j) => g.fillText(s, tx, ty0 + j * CH.lineH + 1));
      g.restore();
    }
  };

  // tally slots beside the headings: Git's three to the left of "Git", SGit's to the right of "SGit"
  const slot = (L, side, j) => { const E = L.E, cx = isPort(L) ? (side === 'git' ? E - 110 : E + 110) : (side === 'git' ? E - 170 : E + 170);
    const hw = (side === 'git' ? headW.git : headW.sgit) / 2; return side === 'git' ? [cx - hw - 30 - j * 24, L.headY] : [cx + hw + 30 + j * 24, L.headY]; };
  const isPort = (L) => L.H > L.W;
  // where a row's winning chip icon sits (for the flight)
  const chipIcon = (L, R, side) => { const top = R.top, cyM = top + CH.labelH + CH.chipGapV + R.chipH / 2, w = side === 'git' ? R.gw : R.sw;
    return side === 'git' ? [L.E - L.gapE - CH.pad - CH.icon / 2, cyM] : [L.E + L.gapE + CH.pad + CH.icon / 2, cyM]; };
  const glowDot = (x, y, r, c, a = 1) => { g.save(); g.globalAlpha = a; const gr = g.createRadialGradient(x, y, 0, x, y, r * 4); gr.addColorStop(0, rgba(c, 0.9)); gr.addColorStop(0.25, rgba(c, 0.35)); gr.addColorStop(1, rgba(c, 0));
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * 4, 0, Math.PI * 2); g.fill(); dot(x, y, r, c); dot(x, y, r * 0.5, '#ffffff'); g.restore(); };

  function render(time, w, h) {
    const t = reduced ? T.still : clamp(time, 0, meta.seconds), port = h > w, L = port ? LAY.port : LAY.land, G = port ? GEOM.port : GEOM.land;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false); renderer.setViewport(0, 0, w, h);
    const s = Math.min(w / L.W, h / L.H); g.setTransform(s, 0, 0, s, (w - L.W * s) / 2, (h - L.H * s) / 2);
    const E = L.E, W = L.W, H = L.H;

    // ground: navy, lighter in the middle
    const bgr = g.createRadialGradient(W / 2, H * 0.42, 0, W / 2, H * 0.42, Math.max(W, H) * 0.75); bgr.addColorStop(0, NAVY2); bgr.addColorStop(1, NAVY);
    g.fillStyle = bgr; g.fillRect(-W, -H, W * 3, H * 3);
    // the balance: each side warms as it wins rows; level at the end
    const wins = (side) => ROWS.reduce((n, r, i) => n + (r.win === side ? ramp(t, T.lit[i], 0.6) : 0), 0) / 3;
    for (const side of ['git', 'sgit']) { const k = wins(side); if (k <= 0) continue; const cx = side === 'git' ? E * 0.55 : E + (W - E) * 0.45;
      const gr = port ? g.createRadialGradient(cx, H * 0.45, 0, cx, H * 0.45, H * 0.45) : g.createRadialGradient(cx, H * 0.45, 0, cx, H * 0.45, W * 0.4);
      gr.addColorStop(0, rgba(side === 'git' ? INK : TEAL, 0.07 * k)); gr.addColorStop(1, rgba(side === 'git' ? INK : TEAL, 0));
      g.fillStyle = gr; g.fillRect(side === 'git' ? 0 : E, 0, side === 'git' ? E : W - E, H); }

    // the folder (behind the edge), drawn from 17.2 s
    const fp = ramp(t, T.folder[0], T.folder[1] - T.folder[0]);
    if (fp > 0) { const [fx0, fy0, fx1, fy1] = L.folder, tab = L.tabW, th = 26;
      const path = () => { g.beginPath(); g.moveTo(fx0 + 12, fy0); g.lineTo(fx0 + tab - 10, fy0); g.lineTo(fx0 + tab + 14, fy0 + th); g.lineTo(fx1 - 12, fy0 + th); g.quadraticCurveTo(fx1, fy0 + th, fx1, fy0 + th + 12);
        g.lineTo(fx1, fy1 - 12); g.quadraticCurveTo(fx1, fy1, fx1 - 12, fy1); g.lineTo(fx0 + 12, fy1); g.quadraticCurveTo(fx0, fy1, fx0, fy1 - 12); g.lineTo(fx0, fy0 + 12); g.quadraticCurveTo(fx0, fy0, fx0 + 12, fy0); g.closePath(); };
      const per = 2 * (fx1 - fx0) + 2 * (fy1 - fy0) + 60;
      g.save(); path(); g.fillStyle = rgba(NAVY2, 0.85 * ramp(t, T.folder[1] - 0.4, 0.5)); g.fill(); g.setLineDash([per * fp, per]); g.strokeStyle = rgba(INK, 0.8); g.lineWidth = 3; g.stroke(); g.restore();
      g.save(); g.globalAlpha = fp * 0.5; seg([[fx0, fy0 + th + 22], [fx1, fy0 + th + 22]], rgba(INK, 0.25), 1.5); g.restore(); }

    // the edge: 2 px dashed, ink at 70%, full height
    g.save(); g.setLineDash([10, 8]); g.strokeStyle = rgba(INK, 0.7); g.lineWidth = 2; g.beginPath(); g.moveTo(E, 0); g.lineTo(E, H); g.stroke(); g.restore();

    // headings and tallies
    const hx = { git: port ? E - 110 : E - 170, sgit: port ? E + 110 : E + 170 };
    g.font = font(700, 30); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = rgba(INK, 0.55 + 0.45 * wins('git')); g.fillText(HEAD_GIT, hx.git, L.headY);
    g.fillStyle = rgba(TEAL, 0.55 + 0.45 * wins('sgit')); g.fillText(HEAD_SGIT, hx.sgit, L.headY);
    const gitRows = [0, 1, 2], sgitRows = [3, 4, 5];
    const flyStart = (side, j) => T.fly0 + (side === 'git' ? j * 2 : j * 2 + 1) * T.flyStep;
    for (const side of ['git', 'sgit']) { const rows = side === 'git' ? gitRows : sgitRows, col = side === 'git' ? INK : TEAL;
      rows.forEach((ri, j) => { const [x, y] = slot(L, side, j), arrive = T.lit[ri] + 0.85, left = flyStart(side, j);
        const ringA = 1 - ramp(t, T.folder[1] + 0.6, 0.6);
        g.save(); g.globalAlpha = ringA; g.strokeStyle = rgba(col, 0.45); g.lineWidth = 2; g.beginPath(); g.arc(x, y, 7, 0, Math.PI * 2); g.stroke(); g.restore();
        if (t >= arrive && t < left) glowDot(x, y, 5.5, col, 0.85 + 0.6 * bump(t, arrive + 0.05, 0.18)); }); }

    // the rows
    const g1a = 1 - ramp(t, T.g1Out[0], T.g1Out[1] - T.g1Out[0]), g1y = -40 * ramp(t, T.g1Out[0], T.g1Out[1] - T.g1Out[0]);
    const g2a = 1 - ramp(t, T.g2Out[0], T.g2Out[1] - T.g2Out[0]), g2y = 24 * ramp(t, T.g2Out[0], T.g2Out[1] - T.g2Out[0]);
    for (const i of gitRows) drawRow(L, G[i], t, i, g1y, g1a);
    for (const i of sgitRows) drawRow(L, G[i], t, i, g2y, g2a);

    // flights: a win flies from its chip to the tally
    ROWS.forEach((r, i) => { const tl = T.lit[i] + 0.15, p = (t - tl) / 0.7; if (p <= 0 || p >= 1) return;
      const side = r.win, j = (side === 'git' ? gitRows : sgitRows).indexOf(i), gy = i < 3 ? g1y : g2y, [ax, ay0] = chipIcon(L, G[i], side), ay = ay0 + gy, [bx, by] = slot(L, side, j);
      const k = s5(p), cx = lerp(ax, bx, 0.5) + (side === 'git' ? -60 : 60), cy = Math.min(ay, by) - 30;
      const x = (1 - k) * (1 - k) * ax + 2 * (1 - k) * k * cx + k * k * bx, y = (1 - k) * (1 - k) * ay + 2 * (1 - k) * k * cy + k * k * by;
      glowDot(x, y, 5, side === 'git' ? INK : TEAL); });

    // the folder's files: each tally light falls into its slot and opens into a file
    const CW = L.cardW, CHh = L.cardH;
    for (const side of ['git', 'sgit']) { const col = side === 'git' ? INK : TEAL;
      for (let j = 0; j < 3; j++) { const ci = side === 'git' ? j : 3 + j, [cx, cy] = L.cards[ci], st = flyStart(side, j), p = (t - st) / T.flyDur;
        if (p <= 0) continue;
        if (p < 1) { const [ax, ay] = slot(L, side, j), k = s5(p), mx = lerp(ax, cx, 0.3), my = Math.min(ay, cy) - 20;
          const x = (1 - k) * (1 - k) * ax + 2 * (1 - k) * k * mx + k * k * cx, y = (1 - k) * (1 - k) * ay + 2 * (1 - k) * k * my + k * k * cy; glowDot(x, y, 5.5, col); continue; }
        const o = backOut((t - st - T.flyDur) / 0.45), a = clamp((t - st - T.flyDur) / 0.2), cw = CW * lerp(0.2, 1, o), chh = CHh * lerp(0.2, 1, o);
        g.save(); g.globalAlpha = a;
        const flash = bump(t, st + T.flyDur + 0.05, 0.2);
        g.shadowColor = rgba(col, 0.6 * flash); g.shadowBlur = 24 * flash;
        g.fillStyle = '#1a3048'; rr(cx - cw / 2, cy - chh / 2, cw, chh, 6); g.fill(); g.shadowBlur = 0;
        g.strokeStyle = rgba(col, 0.75 + 0.25 * flash); g.lineWidth = 2; g.stroke();
        // ragged lines: the file's text, readable on your machine (never characters)
        cardLines[ci].forEach((lw, li) => { g.fillStyle = rgba(INK, 0.32); g.fillRect(cx - cw / 2 + 9, cy - chh / 2 + 12 + li * (chh * 0.12), (cw - 18) * lw, Math.max(2, chh * 0.045)); });
        // badges, with a gentle "each owns its own" pulse at the end
        const bp = ramp(t, T.badge + ci * T.badgeStep, 0.5), pulse = bump(t, side === 'git' ? T.pulseG : T.pulseS, 0.35), bx = cx + cw * 0.18, by = cy + chh * 0.27;
        if (bp > 0) { if (pulse > 0.02) glowDot(bx, by, 6, col, 0.5 * pulse);
          if (side === 'git') branchGlyph(bx, by, INK, bp);
          else { const shutAt = T.badge + ci * T.badgeStep + 0.35, shut = ramp(t, shutAt, 0.25), fl = (t >= shutAt + 0.25 && t < shutAt + 0.55) ? 1 : 0; g.globalAlpha = a * clamp(bp * 2); drawer(bx, by, TEAL, shut, fl); } }
        g.restore(); } }

    // the line
    const la = ramp(t, T.line[0], T.line[1] - T.line[0]);
    if (la > 0) { g.save(); g.globalAlpha = la; g.font = font(700, L.lineSize); g.textAlign = 'center'; g.textBaseline = 'middle';
      const ly = L.lineY + (1 - la) * 14, tw = measure(LINE, font(700, L.lineSize)) + 40;
      g.fillStyle = rgba(NAVY, 0.9); rr(E - tw / 2, ly - L.lineSize * 0.75, tw, L.lineSize * 1.5, 12); g.fill();
      g.fillStyle = INK; g.fillText(LINE, E, ly + 2); g.restore(); }

    tex.needsUpdate = true; renderer.render(scene, camera);
  }
  function dispose() { tex.dispose(); geo.dispose(); mat.dispose(); renderer.dispose(); }
  return { render, dispose };
}
