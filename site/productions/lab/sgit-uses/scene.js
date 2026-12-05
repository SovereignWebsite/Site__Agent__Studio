// Beat 6 of SGit film 1, "Where we use it": five small cards, each a still of its own film's picture drawn from the
// series' shapes (the edge, the lock, sealed blocks, lights), lit one by one by an amber pulse that runs along a day
// track and stops at each card: the same tool, running, use after use. Each card plays its picture once as it lights,
// then holds. All five held lit to 14 s, then "Each has its own film." Horizontal: a row of five inside x 120 to 1160.
// Vertical: a column of five inside the safe area, the track down the left side.
// Everything is drawn to one 2D canvas in pixels each frame and shown through an orthographic camera.
// A lab scene component (see ../harness.js). render(t) is a pure function of t. Apache-2.0. By a scene-smith for c.productions-sgit.
export const meta = {
  id: 'sgit-uses',
  title: 'SGit film 1: where we use it',
  beat: 'Five cards light one by one, each a small picture of its own film: agents that remember, a sealed hand-over, an inbox for every agent, big files between agents, a website the host cannot read.',
  seconds: 14,
  sources: [
    { title: 'S2 sgit.ai llms.txt', url: 'https://sgit.ai/llms.txt' },
    { title: 'S11 sgit.ai use cases', url: 'https://sgit.ai/use-cases/index.md' },
    { title: 'S9 sgit.ai surfaces', url: 'https://sgit.ai/docs/surfaces.md' },
    { title: 'S17 sgit.ai static hosting from a vault', url: 'https://sgit.ai/docs/vault/static-hosting.md' },
  ],
};

const CARDS = [
  { n: 'Film 2', title: 'Agents that remember' },
  { n: 'Film 3', title: 'A sealed hand-over' },
  { n: 'Film 4', title: 'An inbox for every agent' },
  { n: 'Film 5', title: 'Big files between agents' },
  { n: 'Film 7', title: 'A website the host cannot read' },
];
const LIGHT = [1.5, 3.5, 6, 8.5, 11], END_LINE = 'Each has its own film.', END_AT = 12.0, TRACK0 = 0.4, TRACK1 = 12.4;
const NAVY = '#0b1420', NAVY2 = '#12263a', INK = '244, 241, 232', AMB = '255, 200, 87', TEAL = '95, 208, 197';
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', MONO = 'ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (u, a, b) => clamp((u - a) / (b - a));
function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// Layouts. Picture box is always 180 x 150 px; cards place it.
const LAY = {
  land: { W: 1280, H: 720, end: [640, 76, 40],
    cards: CARDS.map((_, i) => ({ x: 120 + i * 211, y: 166, w: 196, h: 362 })),
    pic: (c) => [c.x + 8, c.y + 64], num: (c) => [c.x + c.w / 2, c.y + 34, 'center'], title: (c) => [c.x + c.w / 2, c.y + 262, 'center', 180, 25],
    track: (c) => [[100, 130], [1180, 130]], drop: (c) => [[c.x + c.w / 2, 130], [c.x + c.w / 2, c.y]] },
  port: { W: 720, H: 1280, end: [360, 70, 40],
    cards: CARDS.map((_, i) => ({ x: 64, y: 112 + i * 180, w: 620, h: 166 })),
    pic: (c) => [c.x + 12, c.y + 8], num: (c) => [c.x + 222, c.y + 44, 'left'], title: (c) => [c.x + 222, c.y + 92, 'left', 390, 28],
    track: () => [[34, 100], [34, 1004]], drop: (c) => [[34, c.y + c.h / 2], [c.x, c.y + c.h / 2]] },
};

export async function create({ canvas, THREE, reduced }) {
  const rnd = prng(5122026);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, -1, 1);
  const cv = document.createElement('canvas'), g = cv.getContext('2d');
  const texture = new THREE.CanvasTexture(cv); texture.colorSpace = THREE.SRGBColorSpace; texture.minFilter = THREE.LinearFilter; texture.generateMipmaps = false;
  const geo = new THREE.PlaneGeometry(1, 1), mat = new THREE.MeshBasicMaterial({ map: texture });
  scene.add(new THREE.Mesh(geo, mat));

  // static for sealed content: ragged runs of teal at varying strength, like scrambled lines of text, never characters
  const makeStatic = (rows, w) => Array.from({ length: rows }, () => { const runs = []; let x = rnd() * 4; while (x < w - 3) { const len = 3 + rnd() * 14; runs.push([x, Math.min(len, w - x), 0.25 + rnd() * 0.75]); x += len + 1.5 + rnd() * 4; } return runs; });
  const ST = { block: makeStatic(5, 32), long: makeStatic(3, 112), packet: makeStatic(3, 22) };
  // a grain layer, made once per size
  const grain = {}; const grainFor = (w, h) => { const k = `${w}x${h}`; if (grain[k]) return grain[k];
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), im = x.createImageData(w, h), r = prng(77);
    for (let i = 0; i < im.data.length; i += 4) { const v = r() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 7; }
    x.putImageData(im, 0, 0); return (grain[k] = c); };

  // ---- shared shapes ----
  const rgba = (c, a) => `rgba(${c}, ${a})`;
  const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const edge = (x0, y0, x1, y1, a = 0.7) => { g.save(); g.setLineDash([6, 5]); g.lineWidth = 2; g.strokeStyle = rgba(INK, a); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.restore(); };
  const glow = (x, y, r, c, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, rgba(c, a)); gr.addColorStop(1, rgba(c, 0)); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
  const light = (x, y, c = AMB, k = 1, r = 6) => { glow(x, y, r * 3.6, c, 0.35 * k); g.fillStyle = rgba(c, 0.55 + 0.45 * k); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.fillStyle = rgba('255, 255, 255', 0.5 * k); g.beginPath(); g.arc(x - r * 0.3, y - r * 0.3, r * 0.35, 0, Math.PI * 2); g.fill(); };
  const staticFill = (x, y, w, h, runs, alpha = 1) => { const rows = runs.length, lh = h / rows, sx = w / Math.max(...runs.flat().map((r) => r[0] + r[1]), 1);
    runs.forEach((row, i) => row.forEach(([rx, rl, s]) => { g.fillStyle = rgba(TEAL, s * 0.85 * alpha); g.fillRect(x + rx * sx, y + i * lh + lh * 0.28, rl * sx, Math.max(1.5, lh * 0.42)); })); };
  // the sealed block: 6 px radius, navy fill, 2 px teal outline, a seam across the top third; optional static inside
  const block = (x, y, w, h, runs, a = 1) => { g.save(); g.globalAlpha *= a; rr(x, y, w, h, 6); g.fillStyle = NAVY2; g.fill(); g.lineWidth = 2; g.strokeStyle = rgba(TEAL, 1); g.stroke();
    g.beginPath(); g.moveTo(x + 2, y + h / 3); g.lineTo(x + w - 2, y + h / 3); g.strokeStyle = rgba(TEAL, 0.7); g.lineWidth = 1.5; g.stroke();
    if (runs) staticFill(x + 6, y + h / 3 + 4, w - 12, h * 2 / 3 - 9, runs); g.restore(); };
  // a readable note: ink outline card with plain lines (lines, never letters)
  const note = (x, y, w, h, a = 1, lines = 3) => { g.save(); g.globalAlpha *= a; rr(x, y, w, h, 4); g.fillStyle = 'rgba(244, 241, 232, 0.12)'; g.fill(); g.lineWidth = 2; g.strokeStyle = rgba(INK, 0.9); g.stroke();
    g.fillStyle = rgba(INK, 0.75); for (let i = 0; i < lines; i++) { const lw = (w - 10) * (i === lines - 1 ? 0.6 : 1); g.fillRect(x + 5, y + 6 + i * ((h - 10) / lines), lw, 2); } g.restore(); };
  // the lock: 3 px ink outline (scaled down for the cards), amber only while locking
  const lock = (cx, cy, s, amber) => { const bw = 40 * s, bh = 32 * s, col = amber > 0 ? `rgb(${[244, 241, 232].map((v, i) => Math.round(lerp(v, [255, 200, 87][i], amber))).join(',')})` : rgba(INK, 1);
    g.save(); g.lineWidth = Math.max(2, 3 * s); g.strokeStyle = col; if (amber > 0) glow(cx, cy, 30 * s, AMB, 0.5 * amber);
    rr(cx - bw / 2, cy - bh / 2 + 6 * s, bw, bh, 4 * s); g.fillStyle = NAVY; g.fill(); g.stroke();
    g.beginPath(); g.arc(cx, cy - bh / 2 + 6 * s, bw * 0.3, Math.PI, 0); g.stroke(); g.restore(); };
  const lockFlash = (u, at) => clamp(1 - Math.abs(u - at - 0.15) / 0.15); // amber for 0.3 s
  const envelope = (x, y, w, h, open = 0, a = 1) => { g.save(); g.globalAlpha *= a; rr(x, y, w, h, 3); g.fillStyle = NAVY2; g.fill(); g.lineWidth = 2; g.strokeStyle = rgba(TEAL, 1); g.stroke();
    const fy = lerp(y + h * 0.55, y - h * 0.5, open); g.beginPath(); g.moveTo(x + 1, y + 1); g.lineTo(x + w / 2, fy); g.lineTo(x + w - 1, y + 1); g.stroke();
    if (open < 0.5) { g.fillStyle = rgba(TEAL, 1); g.beginPath(); g.arc(x + w / 2, y + h * 0.55, 3.5, 0, Math.PI * 2); g.fill(); } g.restore(); };

  // ---- the five pictures, in a 180 x 150 box; u = seconds since the card lit (u < 0: the starting state) ----
  const P = [
    // Film 2: a light clones the vault at the start of the day, works down the day line, pushes at the end
    (u, t) => { const k = Math.max(u, 0);
      edge(100, 4, 100, 146);
      block(118, 18, 52, 52, ST.block);
      g.strokeStyle = rgba(INK, 0.3); g.lineWidth = 2; g.beginPath(); g.moveTo(44, 24); g.lineTo(44, 126); g.stroke();
      for (let i = 0; i <= 4; i++) { g.fillStyle = rgba(INK, 0.35); g.fillRect(38, 24 + i * 25.5 - 1, 12, 2); }
      const day = sstep(seg(k, 0.6, 1.35)); g.strokeStyle = rgba(AMB, 0.85); g.lineWidth = 3; g.beginPath(); g.moveTo(44, 24); g.lineTo(44, 24 + 102 * day); g.stroke();
      const c = sstep(seg(k, 0.0, 0.5)); if (u >= 0 && c < 1) { const x = lerp(131, 52, c), y = lerp(31, 12, c); if (x > 100) block(x, y, 26, 26); else note(x, y, 26, 26, 1, 3); }
      const p = sstep(seg(k, 1.4, 1.95)); if (u >= 0 && p > 0 && p < 1) { const x = lerp(52, 131, p), y = lerp(112, 97, p); if (x + 13 < 100) note(x, y, 26, 26, 1, 3); else block(x, y, 26, 26); }
      light(44, 24 + 102 * day, AMB, 1 + 0.08 * Math.sin(t * 2.4), 7);
      lock(100, 108, 0.45, lockFlash(k, 1.62));
      if (p >= 1) block(118, 84, 52, 52, ST.block, sstep(seg(k, 1.9, 2.1)));
    },
    // Film 3: a sealed envelope pinned on a public board; other lights pass it by, one light opens it
    (u, t) => { const k = Math.max(u, 0);
      edge(64, 4, 64, 146);
      rr(78, 10, 96, 130, 6); g.fillStyle = 'rgba(244, 241, 232, 0.05)'; g.fill(); g.lineWidth = 2; g.strokeStyle = rgba(INK, 0.4); g.stroke();
      // other things on the public board, dim
      [[86, 20], [140, 104], [86, 104]].forEach(([x, y]) => envelope(x, y, 26, 18, 0, 0.35));
      const pin = sstep(seg(k, 0, 0.55)), ex = lerp(18, 112, pin), ey = lerp(26, 46, pin);
      const open = sstep(seg(k, 1.45, 1.9));
      envelope(ex, ey, 46, 32, open);
      if (open > 0) note(118, lerp(50, 14, open), 34, 26, open, 3);
      if (pin >= 1) { g.fillStyle = rgba(INK, 0.9); g.beginPath(); g.arc(135, 44, 3, 0, Math.PI * 2); g.fill(); }
      light(lerp(28, 30, pin), lerp(40, 30, pin), AMB, u < 0 ? 1 : 1 - 0.5 * sstep(seg(k, 0.6, 0.9)), 6); // the sender
      // two lights pass close; the envelope stays sealed
      const pass = sstep(seg(k, 0.5, 1.4)), pass2 = sstep(seg(k, 0.7, 1.5)), nudge = (p) => Math.sin(p * Math.PI);
      light(lerp(168, 158, pass) - 14 * nudge(pass), lerp(132, 90, pass), INK, 0.5, 5);
      light(lerp(90, 152, pass2), 132 - 50 * nudge(pass2), INK, 0.5, 5);
      // the one light that can open it
      const rx = lerp(30, 104, sstep(seg(k, 1.0, 1.5))), ry = lerp(118, 70, sstep(seg(k, 1.0, 1.5)));
      light(rx, ry, AMB, 1 + 0.08 * Math.sin(t * 2.4), 6);
    },
    // Film 4: a slot that takes sealed envelopes and answers a small "ok"
    (u, t) => { const k = Math.max(u, 0);
      edge(90, 4, 90, 146);
      rr(110, 26, 62, 98, 8); g.fillStyle = NAVY2; g.fill(); g.lineWidth = 2; g.strokeStyle = rgba(TEAL, 1); g.stroke();
      g.fillStyle = NAVY; g.fillRect(106, 64, 10, 24); g.fillStyle = rgba(TEAL, 1); g.fillRect(114, 62, 2, 28);
      const sent = [0, 0.6, 1.2].map((a) => seg(k, a, a + 0.45));
      const inside = sent.filter((s) => s >= 1).length;
      for (let i = 0; i < inside; i++) { g.fillStyle = rgba(TEAL, 0.55); g.fillRect(124, 112 - i * 6, 36, 3); }
      sent.forEach((s, i) => { if (u >= 0 && s > 0 && s < 1) { const x = lerp(30, 108, sstep(s)); envelope(x, 64, 34, 24, 0, 1 - sstep(seg(s, 0.85, 1))); } });
      if (u < 0) envelope(30, 64, 34, 24, 0);
      // "ok" answers after each arrival; the last one stays
      let ok = 0, oy = 0; sent.forEach((s, i) => { const b = (k - ([0, 0.6, 1.2][i] + 0.45)); if (s >= 1) { ok = i === 2 ? sstep(b / 0.2) : clamp(1 - Math.abs(b - 0.2) / 0.25); oy = sstep(b / 0.3); } });
      if (ok > 0) { g.save(); g.globalAlpha *= ok; rr(30, lerp(28, 18, oy), 50, 32, 16); g.fillStyle = NAVY; g.fill(); g.strokeStyle = rgba(TEAL, 0.95); g.lineWidth = 2; g.stroke();
        g.font = `600 24px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = rgba(INK, 1); g.fillText('ok', 55, lerp(28, 18, oy) + 17); g.restore(); }
      light(18, 76, AMB, 1 + 0.08 * Math.sin(t * 2.4), 6);
    },
    // Film 5: a long sealed block moves from one container to another
    (u, t) => { const k = Math.max(u, 0), m = sstep(seg(k, 0.1, 1.7));
      const box = (x, lit) => { rr(x, 22, 44, 112, 6); g.fillStyle = 'rgba(244, 241, 232, 0.04)'; g.fill(); g.lineWidth = 2; g.strokeStyle = rgba(INK, 0.55); g.stroke();
        g.fillStyle = rgba(INK, 0.35); g.fillRect(x + 8, 30, 28, 2); g.fillRect(x + 8, 36, 18, 2); light(x + 22, 118, AMB, lit, 5); };
      box(4, 1 - 0.5 * m); box(132, 0.5 + 0.5 * m);
      block(lerp(2, 74, m), 58, 104, 36, ST.long);
    },
    // Film 7: sealed blocks at the host; the browser fetches them and decrypts them in the tab into a readable page
    (u, t) => { const k = Math.max(u, 0);
      edge(104, 4, 104, 146);
      // the host: three sealed blocks
      [[124, 14], [124, 60], [124, 106]].forEach(([x, y]) => block(x, y, 40, 34));
      // the browser window
      rr(4, 14, 90, 122, 6); g.fillStyle = 'rgba(244, 241, 232, 0.06)'; g.fill(); g.lineWidth = 2; g.strokeStyle = rgba(INK, 0.8); g.stroke();
      g.beginPath(); g.moveTo(5, 32); g.lineTo(93, 32); g.stroke();
      [14, 24, 34].forEach((x) => { g.fillStyle = rgba(INK, 0.5); g.beginPath(); g.arc(x, 23, 2.5, 0, Math.PI * 2); g.fill(); });
      // the path from the blocks to the window
      g.save(); g.setLineDash([3, 4]); g.strokeStyle = rgba(TEAL, 0.6); g.lineWidth = 2; g.beginPath(); [31, 77, 123].forEach((y) => { g.moveTo(122, y); g.lineTo(96, 77); }); g.stroke(); g.restore();
      const f = [0, 0.3, 0.6].map((a) => sstep(seg(k, a, a + 0.5)));
      f.forEach((s, i) => { if (u >= 0 && s > 0 && s < 1) { const sy = [31, 77, 123][i], x = lerp(144, 70, s), y = lerp(sy, 77, s);
        if (x > 104) block(x - 9, y - 8, 18, 16); else { g.fillStyle = rgba(INK, 0.9); g.fillRect(x - 6, y - 1, 12, 2); } } });
      lock(104, 77, 0.38, lockFlash(k, 0.35));
      // the page in the tab, line by line as the blocks arrive
      const rows = [[12, 42, 50, 6, true], [12, 58, 74], [12, 68, 70], [12, 78, 60], [12, 94, 74], [12, 104, 72], [12, 114, 46]];
      const reveal = seg(k, 0.5, 1.6);
      rows.forEach(([x, y, w, hh, head], i) => { const r = clamp(reveal * rows.length - i); if (r <= 0) return; g.fillStyle = head ? rgba(AMB, 0.9 * r) : rgba(INK, 0.75 * r); g.fillRect(x, y, w * r, hh || 3); });
    },
  ];

  // the layout of words, wrapped to a width, at the given size
  const wrap = (text, px, maxW) => { g.font = `600 ${px}px ${FONT}`; const out = []; let line = '';
    for (const word of text.split(' ')) { const tryL = line ? line + ' ' + word : word; if (g.measureText(tryL).width > maxW && line) { out.push(line); line = word; } else line = tryL; } out.push(line); return out; };
  // where the pulse is on the track at time t (0..1 of the track), stopping at each card as it lights
  const pulseAt = (t, stops) => { const T = [TRACK0, ...LIGHT, TRACK1], S = [0, ...stops, 1];
    if (t <= T[0]) return null; if (t >= T[T.length - 1]) return null;
    for (let i = 0; i < T.length - 1; i++) if (t < T[i + 1]) { const a = T[i] + (i === 0 ? 0 : 0.5); return lerp(S[i], S[i + 1], sstep((t - a) / (T[i + 1] - a))); } return 1; };

  function draw(t, W, H) {
    const port = H > W, L = port ? LAY.port : LAY.land;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
    const bg = g.createRadialGradient(W / 2, H * 0.45, 0, W / 2, H * 0.45, Math.max(W, H) * 0.7); bg.addColorStop(0, NAVY2); bg.addColorStop(1, NAVY); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.drawImage(grainFor(W, H), 0, 0);
    const lit = LIGHT.map((a) => sstep((t - a) / 0.35));
    // the day track and the pulse
    const [A, B] = L.track(), along = (k) => [lerp(A[0], B[0], k), lerp(A[1], B[1], k)];
    const stops = L.cards.map((c) => { const d = L.drop(c)[0]; return port ? (d[1] - A[1]) / (B[1] - A[1]) : (d[0] - A[0]) / (B[0] - A[0]); });
    g.strokeStyle = rgba(INK, 0.18); g.lineWidth = 2; g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.stroke();
    const pk = pulseAt(t, stops), reach = t >= TRACK1 ? 1 : pk == null ? 0 : pk;
    if (reach > 0) { g.strokeStyle = rgba(AMB, 0.45); g.beginPath(); g.moveTo(...A); g.lineTo(...along(reach)); g.stroke(); }
    L.cards.forEach((c, i) => { const [d0, d1] = L.drop(c); g.strokeStyle = rgba(lit[i] > 0 ? AMB : INK, lit[i] > 0 ? 0.25 + 0.4 * lit[i] : 0.18); g.lineWidth = 2; g.beginPath(); g.moveTo(...d0); g.lineTo(...d1); g.stroke();
      g.fillStyle = rgba(lit[i] > 0 ? AMB : INK, lit[i] > 0 ? 0.9 : 0.3); g.beginPath(); g.arc(d0[0], d0[1], 4, 0, Math.PI * 2); g.fill(); });
    if (pk != null) { const [px, py] = along(pk); light(px, py, AMB, 1.1, 6); }
    // the cards
    L.cards.forEach((c, i) => { const k = lit[i], u = t - LIGHT[i], flash = Math.exp(-Math.pow((u - 0.15) / 0.3, 2)) * (u > -0.2 ? 1 : 0);
      if (flash > 0.01) { g.save(); g.shadowColor = rgba(AMB, 0.6 * flash); g.shadowBlur = 30; rr(c.x, c.y, c.w, c.h, 10); g.strokeStyle = rgba(AMB, 0.7 * flash); g.lineWidth = 2; g.stroke(); g.restore(); }
      rr(c.x, c.y, c.w, c.h, 10); g.fillStyle = `rgba(18, 38, 58, ${0.45 + 0.35 * k})`; g.fill(); g.lineWidth = 2; g.strokeStyle = rgba(INK, 0.16 + 0.34 * k); g.stroke();
      const [nx, ny, na] = L.num(c); g.font = `600 26px ${MONO}`; g.textAlign = na; g.textBaseline = 'middle'; g.fillStyle = k > 0 ? rgba(AMB, 0.35 + 0.65 * k) : rgba(INK, 0.35); g.fillText(CARDS[i].n, nx, ny);
      const [qx, qy] = L.pic(c); g.save(); g.translate(qx, qy); g.beginPath(); g.rect(-4, -4, 188, 158); g.clip(); g.globalAlpha = 0.28 + 0.72 * k; P[i](u, t); g.restore();
      const [tx, ty, ta, tw, tp] = L.title(c), lines = wrap(CARDS[i].title, tp, tw);
      g.save(); g.globalAlpha = k; g.font = `600 ${tp}px ${FONT}`; g.textAlign = ta; g.textBaseline = 'middle'; g.fillStyle = rgba(INK, 1);
      lines.forEach((s, j) => g.fillText(s, tx, ty + j * tp * 1.25 + 8 * (1 - k))); g.restore(); });
    // the closing line
    const e = sstep((t - END_AT) / 0.6); if (e > 0) { const [ex, ey, ep] = L.end; g.save(); g.globalAlpha = e; g.font = `600 ${ep}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = rgba(INK, 1); g.fillText(END_LINE, ex, ey + 6 * (1 - e)); g.restore(); }
  }

  function render(time, w, h) {
    const t = reduced ? meta.seconds : clamp(time, 0, meta.seconds);
    if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false); renderer.setViewport(0, 0, w, h);
    draw(t, w, h); texture.needsUpdate = true; renderer.render(scene, camera);
  }
  function dispose() { geo.dispose(); mat.dispose(); texture.dispose(); renderer.dispose(); }
  return { render, dispose };
}
