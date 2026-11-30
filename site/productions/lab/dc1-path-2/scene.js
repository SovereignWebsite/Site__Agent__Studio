// Beat 3 of the data-centres film 1, "Explorers, villagers, town planners" (13 s, horizontal first). Left to right on a
// dark map. 0 to 4 s: faint amber specks wake on the left and from each a faint teal trail wanders right (explore with
// AI); the line "explorers → villagers → town planners" builds at the top as the voice names them, and far right the
// warm windows of a small town already show. 4 to 6.5 s: the trails that work find each other and brighten at one
// meeting point; the ones that went nowhere fade (explorers find what works). 6.5 to 9 s: the camera moves right with
// the story; one solid ink path runs on from the meeting point and a small code card is drawn on it, its code typed in
// (villagers turn it into code). 9 to 13 s: the path runs on into the town, a street of low plain buildings with their
// windows already lit; the card sends a copy of itself to every building and each lands as a small device screen in a
// window, glowing teal (town planners: share it, everyone can use it). End state: the card on its path, every
// building with its small teal screen, all three words lit. v0.2: the devices (laptop, tablet, phone) are about 30%
// larger, in a larger lit window, and each building's amber windows dim as its device lands, so the end reads as
// people's own devices lighting up (the computers we already have), not only a town of buildings. v0.2b (audience
// panel): as the copies land the camera zooms briefly into one window (10 to 12.4 s) so its laptop is seen large, a
// screen with code on it on a desk, then pulls back as the rest light; the devices have a bezel, a base and code lines
// on their screens so they read as devices at any size. Nothing that matters is drawn in the caption band (y 530 to 660; y 880 to
// 1100 in portrait). render(t) is a pure function of t; randomness is a fixed-seed PRNG run once in create(). WebGL
// through the THREE passed in: one full-frame shader draws the ground, the map's contours and the town's warmth; a 2D
// canvas on a second quad carries the drawing and the type. A lab scene component (see ../harness.js). Apache-2.0. By
// the studio's scene-smith for c.productions-datacentres.
export const meta = {
  id: 'dc1-path-2',
  title: 'Explorers, villagers, town planners',
  beat: 'Beat 3 of film 1. A better path: many rough trails explore with AI, the ones that work become one plain path and one small piece of code, and the code is shared to every building in a small town, where it runs on the devices people already have.',
  seconds: 13,
  sources: [
    { title: 'Simon Wardley, "How to organise yourself: the dangerous path to Explorer, Villager and Town Planners" (blog.gardeviance.org, 7 Dec 2023)', url: 'https://blog.gardeviance.org/' },
    { title: 'Dinis Cruz, "Data centres are the wrong conversation"', url: 'https://newsroom.sgit.ai/articles/data-centres-are-the-wrong-conversation.html' },
    { title: 'Dinis Cruz\'s brief for this film: site/productions/plans/2026-11-30-data-centres-cell.md', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/dev/site/productions/plans/2026-11-30-data-centres-cell.md' },
  ],
};

// ---- Colours and type (the house look, as the cover) ----
const NAVY0 = '#0b1420', NAVY1 = '#12263a', INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5', SLATE = '#33496a';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const MONO = 'ui-monospace, "SFMono-Regular", Menlo, Consolas, "DejaVu Sans Mono", monospace';
const LABEL = 'Drawn by code · voice made by AI · sources on the page';
const WORDS = ['explorers', 'villagers', 'town planners'], ARROW = ' → ';
const W_EXPLORE = 'explore with AI', W_CODE = 'turn it into code', W_SHARE = 'share it';
// the card's own code: four lines of plain structure (the film draws itself), no secrets; [text, keyword?] runs
const CODE = [[['function', 1], [' run(t) {', 0]], [['  draw(frame(t));', 0]], [['}', 0]], [['share(run);', 0]]];
const CODE_LEN = CODE.reduce((a, l) => a + l.reduce((b, [s]) => b + s.length, 0), 0);

// ---- Timing (s) ----
const T = { words: [1.7, 2.4, 3.0], active: [4.0, 6.5, 9.0], allLit: 12.3, conv: [4.5, 5.5], meet: [4.9, 5.8],
  lExplore: 4.2, lCode: 6.9, lShare: 9.5, path1: [6.2, 6.9], card: [6.8, 7.3], type: [7.3, 8.5], path2: [8.9, 9.7],
  copy0: 9.75, copyGap: 0.24, copyDur: 0.55, town: [8.8, 9.8], sync: 12.6, end: 13,
  zoom: { in: [9.95, 10.7], out: [11.75, 12.35], k: 3, Z: 4.2 } };   // the close look: which copy (by landing order), how close

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k;
const win = (t, a, b) => clamp((t - a) / (b - a)), ease = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };
const easeOut = (v) => 1 - Math.pow(1 - clamp(v), 3);
const prng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
const rgba = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;

// ---- Layouts. World units = layout px before the camera; cam(t) gives the world x, y at the screen's left, top.
// trails: start box [x0, x1, y0, y1], where they start, where they meet. path1: meeting point to the card; path2: the
// card to the town and on as its back street. town: rows of [ground y, [x0, x1, floors, roof, windows] ...] from tx.
// words: the stage labels [x, y, align]. ----
const LAY = {
  L: { W: 1280, H: 720, clipY: 720, focus: [640, 340], label: [640, 14, 24], line: { cx: 640, base: 94, size: 42, maxW: 1000, lead: 0 },
    trails: { box: [40, 560, 140, 484], starts: 'left', c: [600, 340] },
    card: [690, 265, 300, 150], path1: [[600, 340], [690, 340]], path2: [[990, 340], [1050, 340], [1620, 340]], floor: 40,
    tx: 1050, rows: [[340, [[0, 96, 3, 'flat', 2], [110, 206, 2, 'saw', 3], [220, 300, 3, 'step', 2], [314, 410, 2, 'flat', 3], [424, 500, 3, 'flat', 2]]],
      [482, [[-20, 90, 2, 'flat', 3], [104, 200, 3, 'flat', 3], [214, 310, 2, 'step', 2], [324, 410, 2, 'flat', 2], [424, 520, 2, 'flat', 3]]]],
    words: { explore: [300, 512, 'center'], code: [840, 512, 'center'], share: [1300, 518, 'center'], size: 28 },
    cam: (t) => [lerp(lerp(-10, 200, ease(win(t, 5.9, 7.5))), 635, ease(win(t, 8.7, 10.5))), 0], warm: [1300, 370, 330, 190] },
  P: { W: 720, H: 1280, clipY: 878, focus: [360, 560], label: [360, 22, 26], line: { cx: 360, base: 156, size: 40, maxW: 672, lead: 48 },   // v0.4: the title line below the top 120 px
    trails: { box: [30, 690, 226, 424], starts: 'top', c: [360, 446] },
    card: [210, 515, 300, 150], path1: [[360, 446], [360, 515]], path2: [[360, 665], [360, 790], [760, 790], [-40, 790]], floor: 36,
    tx: 30, rows: [[790, [[0, 110, 3, 'flat', 3], [124, 236, 2, 'saw', 3], [384, 470, 2, 'flat', 2], [484, 660, 3, 'flat', 4]]],
      [872, [[0, 120, 2, 'flat', 3], [138, 270, 2, 'flat', 4], [290, 392, 2, 'step', 2], [410, 540, 2, 'flat', 3], [558, 660, 2, 'flat', 2]]]],
    words: { explore: [360, 206, 'center'], code: [378, 494, 'left'], share: [378, 704, 'left'], size: 28 },
    cam: () => [0, 0], warm: [360, 800, 380, 120] },
};

// the town for a layout: low plain buildings (two or three floors, flat, stepped or saw-tooth roofs, never a house
// pentagon), windows lit amber from the start; one window in each is where the copy of the card lands
function townFor(L, r) {
  const out = [], FLOOR = L.floor, WS = Math.round(FLOOR * 0.45);
  L.rows.forEach(([gy, specs], row) => specs.forEach(([a, b, floors, roof, nw]) => {
    const x0 = L.tx + a, x1 = L.tx + b, top = gy - floors * FLOOR, cx = (x0 + x1) / 2, wins = [];
    for (let f = 0; f < floors; f++) {
      const wy = gy - (f + 1) * FLOOR + Math.round(FLOOR * 0.27), ww = WS, wh = WS, span = x1 - x0 - 22 - ww;
      for (let c = 0; c < nw; c++) { const wx = x0 + 11 + (nw === 1 ? span / 2 : span * c / (nw - 1));
        if (f === 0 && Math.abs(wx + ww / 2 - cx) < 14) continue; wins.push({ x: wx, y: wy, w: ww, h: wh, r: r() }); }
    }
    const bl = { row, x0, x1, gy, top, cx, roof, wins, door: { x: cx - FLOOR * 0.2, y: gy - FLOOR * 0.67, w: FLOOR * 0.4, h: FLOOR * 0.67 }, ds: FLOOR / 30 };
    if (roof === 'step') bl.step = [x0 + (x1 - x0) * 0.24, x1 - (x1 - x0) * 0.24, top - FLOOR * 0.7];
    const order = wins.map((w, j) => j).sort((p, q) => wins[p].r - wins[q].r);
    order.forEach((j, k) => { const w = wins[j]; w.slot = k === 0; w.off = k > 0 && w.r > 0.88; if (w.slot) { w.x -= WS * 0.62; w.y -= WS * 0.55; w.w = WS * 2.24; w.h = WS * 2.0; } });
    out.push(bl);
  }));
  // the copies land left to right, the rows interleaved
  out.slice().sort((p, q) => p.cx - q.cx).forEach((b, k) => { b.k = k; b.kind = k % 3; b.tc = T.copy0 + k * T.copyGap; });
  return out;
}

// the trails for a layout: wandering lines from their start to the meeting point (about two in three), or stopping short
function trailsFor(L, r) {
  const { box: [x0, x1, y0, y1], starts, c: [cx, cy] } = L.trails, out = [];
  for (let i = 0; i < 30; i++) {
    const ok = i % 5 !== 1 && i % 7 !== 3, u = (i + r() * 0.8) / 30;
    let sx, sy;
    if (starts === 'top') { sx = lerp(x0 + 6, x1 - 6, u); sy = y0 + 4 + r() * 40; if (u < 0.12 || u > 0.88) sy += r() * 60; }
    else { sx = x0 + r() * 70; sy = lerp(y0 + 8, y1 - 8, u); }
    const dx = cx - sx, dy = cy - sy, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
    const A = 18 + r() * 44, f1 = 5 + r() * 5, f2 = 11 + r() * 8, p1 = r() * 6.28, p2 = r() * 6.28, along = 0.06 + r() * 0.08, pts = [];
    for (let j = 0; j <= 90; j++) {
      const v = j / 90, damp = Math.pow(1 - v, 0.9) * Math.min(1, v * 6), off = A * damp * (Math.sin(f1 * v + p1) + 0.6 * Math.sin(f2 * v + p2));
      const al = along * len * damp * Math.sin(f2 * 0.5 * v + p2);
      pts.push([clamp(sx + dx * v + nx * off + dx / len * al, x0, x1 + 40), clamp(sy + dy * v + ny * off + dy / len * al, y0, y1)]);
    }
    const t0 = 0.15 + r() * (ok ? 1.8 : 2.4), stop = ok ? 1 : 0.3 + r() * 0.45;
    const t1 = ok ? lerp(4.2, 5.3, r()) : t0 + (1.5 + r()) * stop * 1.4;
    out.push({ pts, ok, t0, t1, stop, a: 0.3 + r() * 0.2, w: 1.5 + r() * 1.2 });
  }
  return out;
}

export async function create({ canvas, THREE, reduced }) {
  const W = {};
  for (const k of ['L', 'P']) W[k] = { trails: trailsFor(LAY[k], prng(k === 'L' ? 1301 : 1302)), town: townFor(LAY[k], prng(20261130)) };

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor(NAVY0, 1);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene(), quad = new THREE.PlaneGeometry(2, 2);
  const v3 = (hex) => new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));
  const U = { uRes: { value: new THREE.Vector2(1280, 720) }, uCam: { value: new THREE.Vector2() }, uK: { value: 1 }, uMap: { value: 1 },
    uWarm: { value: new THREE.Vector4() }, uWarmA: { value: 0 }, uTealA: { value: 0 },
    uNavy0: { value: v3(NAVY0) }, uNavy1: { value: v3(NAVY1) }, uSlate: { value: v3(SLATE) }, uAmber: { value: v3(AMBER) }, uTeal: { value: v3(TEAL) } };
  const mat = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float;
uniform vec2 uRes, uCam; uniform float uK, uMap, uWarmA, uTealA; uniform vec4 uWarm;
uniform vec3 uNavy0, uNavy1, uSlate, uAmber, uTeal;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }
void main() {
  vec2 fp = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec3 col = mix(uNavy0, uNavy1, smoothstep(0.0, 1.0, fp.y / uRes.y));
  // the dark map: contour lines in world space, so they move with the camera
  vec2 w = fp / uK + uCam;
  float h = fbm(w * 0.0042 + 3.0) * 9.0, d = abs(fract(h + 0.5) - 0.5) / max(fwidth(h), 1e-4);
  float ln = 1.0 - clamp(d - 0.4, 0.0, 1.0), major = step(0.5, fract(floor(h + 0.5) * 0.5));
  col += uSlate * ln * uMap * (0.20 + 0.14 * major);
  // the town's warmth on the night, and the teal of the code running in it
  vec2 q = (w - uWarm.xy) / uWarm.zw; float e = dot(q, q);
  col += uAmber * uWarmA * (0.11 * exp(-e * 1.4) + 0.035 * exp(-sqrt(e) * 1.1));
  col += uTeal * uTealA * 0.07 * exp(-e * 2.2);
  float vig = length((fp / uRes - 0.5) * vec2(1.0, 0.85)); col *= 1.0 - 0.3 * smoothstep(0.32, 0.85, vig);
  col += (hash(fp) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}` });
  const bg = new THREE.Mesh(quad, mat); bg.frustumCulled = false; bg.renderOrder = 0; scene.add(bg);
  const hud = document.createElement('canvas'), g = hud.getContext('2d'), tex = new THREE.CanvasTexture(hud);
  tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const hudMat = new THREE.ShaderMaterial({ uniforms: { map: { value: tex } }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = texture2D(map, vUv); }' });
  const hudMesh = new THREE.Mesh(quad, hudMat); hudMesh.frustumCulled = false; hudMesh.renderOrder = 1; scene.add(hudMesh);
  try { await Promise.all([document.fonts.load('700 42px Inter'), document.fonts.load('600 28px Inter'), document.fonts.load('400 24px Inter')]); } catch (e) { /* the fallback sans */ }

  const glow = (x, y, r, hex, a) => { if (a <= 0.003) return; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, rgba(hex, a)); gr.addColorStop(1, rgba(hex, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const text = (s, x, y, align, size, weight, color, a = 1) => {
    if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `${weight} ${size}px ${FONT}`; g.textAlign = align; g.textBaseline = 'alphabetic';
    g.shadowColor = 'rgba(11,20,32,0.95)'; g.shadowBlur = 14; g.fillStyle = color; g.fillText(s, x, y); g.shadowBlur = 0; g.fillText(s, x, y); g.restore();
  };
  const polyTo = (pts, n) => { const m = Math.floor(n), fr = n - m; g.moveTo(pts[0][0], pts[0][1]);
    for (let j = 1; j <= m && j < pts.length; j++) g.lineTo(pts[j][0], pts[j][1]);
    const a = pts[Math.min(pts.length - 1, m)], b = pts[Math.min(pts.length - 1, m + 1)], hx = lerp(a[0], b[0], fr), hy = lerp(a[1], b[1], fr);
    if (fr > 0) g.lineTo(hx, hy); return [hx, hy]; };
  // a polyline drawn to fraction p of its length; returns its tip
  const along = (pts, p) => { let tot = 0; for (let i = 1; i < pts.length; i++) tot += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    let left = tot * p, tip = pts[0]; g.moveTo(...pts[0]);
    for (let i = 1; i < pts.length && left > 0; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]), k = Math.min(1, left / l);
      tip = [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)]; g.lineTo(...tip); left -= l; } return tip; };

  // ---- explorers: the trails, each from a faint amber speck ----
  const drawTrails = (t, L, trails) => {
    const conv = ease(win(t, T.conv[0], T.conv[1])), settle = ease(win(t, 7.0, 8.2));
    g.lineCap = 'round'; g.lineJoin = 'round';
    for (const tr of trails) {
      const sp = lerp(0.45, 1, ease(win(t, tr.t0 - 0.25, tr.t0 + 0.15)));
      const [sx, sy] = tr.pts[0], fade = tr.ok ? lerp(1, 0.6, settle) : lerp(1, 0.35, win(t, tr.t1, tr.t1 + 1.2));
      glow(sx, sy, 12, AMBER, 0.5 * sp * fade); g.fillStyle = rgba(AMBER, 0.75 * sp * fade); g.beginPath(); g.arc(sx, sy, 1.8, 0, 7); g.fill();
      const p = win(t, tr.t0, tr.t1); if (p <= 0) continue;
      let a = tr.a; if (!tr.ok) a *= lerp(1, 0.4, win(t, tr.t1, tr.t1 + 1.2)) * lerp(1, 0.6, conv); else a = lerp(a, 0.9, conv) * lerp(1, 0.6, settle);
      g.strokeStyle = rgba(TEAL, a); g.lineWidth = tr.w * (tr.ok ? lerp(1, 1.6, conv) : 1); g.beginPath(); const hd = polyTo(tr.pts, p * tr.stop * 90); g.stroke();
      if (p < 1) { glow(hd[0], hd[1], 13, TEAL, 0.5); g.fillStyle = rgba('#c9f4ef', 0.95); g.beginPath(); g.arc(hd[0], hd[1], 2.5, 0, 7); g.fill(); }
      else if (!tr.ok) { g.fillStyle = rgba(TEAL, a); g.beginPath(); g.arc(hd[0], hd[1], 2.2, 0, 7); g.fill(); }
    }
    const [cx, cy] = L.trails.c, mk = ease(win(t, T.meet[0], T.meet[1])), pulse = Math.exp(-Math.abs(t - T.meet[1]) / 0.3);
    glow(cx, cy, 40 + 24 * pulse, TEAL, (0.4 + 0.3 * pulse) * mk);
  };

  // ---- villagers: the ink path and the card ----
  const drawCard = (x, y, w, h, outlineP, chars, cursor, flash) => {
    g.save(); g.fillStyle = rgba(NAVY0, 0.96 * Math.min(1, outlineP * 1.4)); g.beginPath(); g.roundRect(x, y, w, h, 10); g.fill();
    const per = 2 * (w + h); g.setLineDash([per * outlineP, per]); g.lineWidth = 3;
    g.strokeStyle = `rgb(${Math.round(lerp(244, 95, flash))},${Math.round(lerp(241, 208, flash))},${Math.round(lerp(232, 197, flash))})`; g.stroke(); g.setLineDash([]);
    if (chars > 0) {
      const size = 24, lh = size * 1.2, pad = 22; g.font = `500 ${size}px ${MONO}`; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
      let left = chars, ex = x, ey = y;
      CODE.forEach((line, i) => { let cx = x + pad; const by = y + 20 + size * 0.95 + i * lh;
        for (const [s, k] of line) { if (left <= 0) break; const part = s.slice(0, left); left -= part.length; g.fillStyle = k ? TEAL : INK; g.fillText(part, cx, by); cx += g.measureText(part).width; }
        if (left >= 0 && (cx > x + pad || i === 0)) { ex = cx; ey = by; } });
      if (cursor) { g.fillStyle = TEAL; g.fillRect(ex + 2, ey - size * 0.8, size * 0.5, size * 0.95); }
    }
    g.restore();
  };
  const drawPath = (t, L) => {
    // "there's a better path": first a faint dotted route from the trails to the town, drawn left to right, which the
    // solid path later makes real
    const hp = easeOut(win(t, 0.2, 1.8)), ha = 0.32 * (1 - ease(win(t, T.path2[1], T.path2[1] + 0.4)));
    if (hp > 0 && ha > 0) { g.save(); g.setLineDash([3, 11]); g.lineCap = 'round'; g.strokeStyle = rgba(INK, ha); g.lineWidth = 3; g.beginPath();
      along([...L.path1, ...L.path2.slice(0, 3)], hp); g.stroke(); g.restore(); }
    g.strokeStyle = INK; g.lineCap = 'round'; g.lineJoin = 'round';
    const p1 = easeOut(win(t, T.path1[0], T.path1[1]));
    if (p1 > 0) { g.lineWidth = 7; g.beginPath(); along(L.path1, p1); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(...L.path1[0], 8, 0, 7); g.fill(); }
    const p2 = win(t, T.path2[0], T.path2[1]);
    if (p2 > 0) { // the path runs on into the town and becomes its back street, thinning as it goes
      const pts = L.path2; g.lineWidth = 7; g.beginPath(); const tip = along(pts.slice(0, 2), Math.min(1, p2 * 2.2)); g.stroke();
      if (p2 > 0.45) { const k = (p2 - 0.45) / 0.55, [a, b] = [pts[1], pts[2]], gr = g.createLinearGradient(a[0], a[1], b[0], b[1]);
        gr.addColorStop(0, rgba(INK, 1)); gr.addColorStop(0.5, rgba(INK, 0.55)); gr.addColorStop(1, rgba(INK, 0));
        g.strokeStyle = gr; g.lineWidth = 5; g.beginPath(); g.moveTo(...a); g.lineTo(lerp(a[0], b[0], easeOut(k)), lerp(a[1], b[1], easeOut(k))); g.stroke();
        if (pts[3]) { const c = pts[3], g2 = g.createLinearGradient(a[0], a[1], c[0], c[1]); g2.addColorStop(0, rgba(INK, 1)); g2.addColorStop(0.5, rgba(INK, 0.55)); g2.addColorStop(1, rgba(INK, 0));
          g.strokeStyle = g2; g.beginPath(); g.moveTo(...a); g.lineTo(lerp(a[0], c[0], easeOut(k)), lerp(a[1], c[1], easeOut(k))); g.stroke(); } }
      if (p2 < 0.5) glow(tip[0], tip[1], 16, INK, 0.5);
    }
  };

  // ---- town planners: the town, the copies, the small screens ----
  const outline = (b) => { const { x0, x1, top, gy } = b; g.beginPath(); g.moveTo(x0, gy); g.lineTo(x0, top);
    if (b.roof === 'saw') { const n = 3, wd = (x1 - x0) / n; for (let i = 0; i < n; i++) { g.lineTo(x0 + i * wd, top - 12); g.lineTo(x0 + (i + 1) * wd, top); } }
    else if (b.roof === 'step') { const [s0, s1, sy] = b.step; g.lineTo(s0, top); g.lineTo(s0, sy); g.lineTo(s1, sy); g.lineTo(s1, top); }
    else { g.lineTo(x0 - 3, top); g.lineTo(x0 - 3, top - 5); g.lineTo(x1 + 3, top - 5); g.lineTo(x1 + 3, top); }
    g.lineTo(x1, top); g.lineTo(x1, gy); g.closePath(); };
  // a small generic device standing in a window: laptop, tablet or phone, a dark body with a bezel, its screen lit
  // teal with a few lines of code on it (the copy that landed); drawn so it still reads as a device when seen large
  const drawDevice = (kind, cx, by, s, a) => {
    g.save(); g.globalAlpha = a; g.strokeStyle = INK; g.lineWidth = 1.3; g.lineJoin = 'round';
    const body = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = '#16263a'; g.fill(); g.stroke(); };
    const screen = (x, y, w, h) => { g.fillStyle = rgba('#8ff0e6', 0.95); g.fillRect(x, y, w, h);
      const lh = h / 5; [[0, 0.55], [0.15, 0.75], [0.15, 0.4], [0, 0.3]].forEach(([ind, len], j) => {
        g.fillStyle = j === 0 ? rgba('#0f5a55', 0.85) : rgba(NAVY0, 0.5); g.fillRect(x + w * (0.1 + ind * 0.8), y + lh * (0.7 + j), w * 0.8 * len, lh * 0.38); }); };
    if (kind === 0) { // laptop: the lid with its screen, then the base seen from the front
      body(cx - 7 * s, by - 12 * s, 14 * s, 10 * s, 0.8 * s); screen(cx - 6 * s, by - 11 * s, 12 * s, 8 * s);
      g.beginPath(); g.moveTo(cx - 7.4 * s, by - 2 * s); g.lineTo(cx + 7.4 * s, by - 2 * s); g.lineTo(cx + 9 * s, by); g.lineTo(cx - 9 * s, by); g.closePath();
      g.fillStyle = '#2a3f58'; g.fill(); g.stroke(); }
    else if (kind === 1) { body(cx - 5 * s, by - 14 * s, 10 * s, 13 * s, 1.2 * s); screen(cx - 4 * s, by - 13 * s, 8 * s, 11 * s); }
    else { body(cx - 3.2 * s, by - 13 * s, 6.4 * s, 12 * s, 1.1 * s); screen(cx - 2.6 * s, by - 11.8 * s, 5.2 * s, 9.6 * s);
      g.fillStyle = rgba(INK, 0.7); g.fillRect(cx - 0.9 * s, by - 12.6 * s, 1.8 * s, 0.35 * s); }
    g.restore(); };
  const drawTown = (t, town, townA) => {
    for (const b of town) {
      g.globalAlpha = townA; outline(b); g.fillStyle = '#14263a'; g.fill(); g.strokeStyle = rgba(INK, 0.6); g.lineWidth = 2; g.stroke();
      g.fillStyle = rgba(SLATE, 0.8); g.fillRect(b.door.x, b.door.y, b.door.w, b.door.h);
      for (const w of b.wins) { const land = w.slot ? ease(win(t, b.tc + T.copyDur - 0.05, b.tc + T.copyDur + 0.2)) : 0;
        const dim = 1 - 0.55 * ease(win(t, b.tc + T.copyDur, b.tc + T.copyDur + 0.6));   // the windows step back as the device lights
        g.fillStyle = w.off ? rgba(SLATE, 0.6) : (w.slot ? '#ffcc6e' : rgba('#ffcc6e', dim)); g.fillRect(w.x, w.y, w.w, w.h);
        if (land > 0) { g.fillStyle = rgba('#203a52', land); g.fillRect(w.x, w.y, w.w, w.h); } }
      g.globalAlpha = 1;
    }
    g.globalCompositeOperation = 'lighter';
    for (const b of town) for (const w of b.wins) if (!w.off) glow(w.x + w.w / 2, w.y + w.h / 2, 20 * b.ds, AMBER, 0.15 * townA * (1 - 0.55 * ease(win(t, b.tc + T.copyDur, b.tc + T.copyDur + 0.6))));
    g.globalCompositeOperation = 'source-over';
  };
  const drawCopies = (t, L, town, focus, z) => {
    const [x, y, w, h] = L.card; let flash = 0, landed = 0;
    for (const b of town) {
      const sl = b.wins.find((q) => q.slot), tx = sl.x + sl.w / 2, ty = sl.y + sl.h / 2, t0 = b.tc, p = win(t, t0, t0 + T.copyDur), dd = t - t0;
      if (dd > -0.02 && dd < 0.35) flash = Math.max(flash, 1 - dd / 0.35);
      const land = ease(win(t, t0 + T.copyDur - 0.05, t0 + T.copyDur + 0.2)), pop = Math.max(0, 1 - Math.abs(t - t0 - T.copyDur - 0.05) / 0.35, 0.8 * Math.exp(-Math.abs(t - T.sync) / 0.22));
      landed += land;
      if (land > 0) { g.globalCompositeOperation = 'lighter'; glow(tx, ty, 18 + 26 * pop, TEAL, 0.35 + 0.45 * pop); g.globalCompositeOperation = 'source-over';
        drawDevice(b.kind, tx, sl.y + sl.h - 3, 1.3 * b.ds * lerp(0.5, 1, easeOut(land)) * (1 + 0.2 * pop), land); }
      if (p <= 0 || p >= 1) continue;
      const fa = b === focus ? 1 : 1 - 0.85 * z;   // in the close look, only the copy for the window in view is clear
      if (fa <= 0.02) continue; g.save(); g.globalAlpha = fa;
      const e = ease(p), fx = clamp(tx, x + 30, x + w - 30), fy = L === LAY.L ? y + h / 2 : y + h;
      const fx2 = L === LAY.L ? x + w : fx, mx = lerp(fx2, tx, 0.5), my = Math.min(fy, ty) - 40 - 0.12 * Math.abs(tx - fx2);
      const qx = (1 - e) ** 2 * fx2 + 2 * (1 - e) * e * mx + e * e * tx, qy = (1 - e) ** 2 * fy + 2 * (1 - e) * e * my + e * e * ty;
      const cw = lerp(w * 0.28, sl.w * 0.8, e), ch = lerp(h * 0.28, sl.h * 0.75, e);
      g.save(); g.setLineDash([4, 3]); g.strokeStyle = rgba(TEAL, 0.95); g.lineWidth = 2; g.beginPath(); g.roundRect(qx - cw / 2, qy - ch / 2, cw, ch, 3); g.stroke(); g.restore();
      for (let j = 0; j < 3; j++) { g.fillStyle = rgba(j < 1 ? TEAL : INK, 0.75 * (1 - e)); g.fillRect(qx - cw / 2 + 5, qy - ch / 2 + 5 + j * (ch - 10) / 2.5, (cw - 10) * [0.5, 0.75, 0.3][j], 1.6); }
      g.restore();
    }
    flash = Math.max(flash, 0.8 * Math.exp(-Math.abs(t - T.sync) / 0.22));   // all together at the end: one code, everywhere
    return { flash, landed: landed / town.length };
  };

  // ---- the line at the top: the three names, built as the voice says them, the stage being told underlined ----
  const drawLine = (t, L) => {
    const Ln = L.line; let fs = Ln.size; g.font = `700 ${fs}px ${FONT}`;
    const full = WORDS.join(ARROW); let wd = g.measureText(full).width, two = false;
    if (wd > Ln.maxW) { const f2 = Math.floor(fs * Ln.maxW / wd); if (f2 >= 32 || !Ln.lead) { fs = Math.max(32, f2); } else two = true; g.font = `700 ${fs}px ${FONT}`; }
    // pieces: [text, word index or -1 for an arrow]
    const pieces = []; WORDS.forEach((s, i) => { pieces.push([s, i]); if (i < 2) pieces.push([ARROW, -(i + 1)]); });
    const rows = two ? [pieces.slice(0, 4), pieces.slice(4)] : [pieces];
    const pos = [];
    rows.forEach((row, ri) => { const rw = row.reduce((a, [s]) => a + g.measureText(s).width, 0); let x = Ln.cx - rw / 2;
      row.forEach(([s, k]) => { const ww = g.measureText(s).width; pos.push({ s, k, x, w: ww, y: Ln.base + ri * Ln.lead }); x += ww; }); });
    const act = T.active.reduce((a, s, i) => (t >= s ? i : a), -1), lit = ease(win(t, T.allLit, T.allLit + 0.5));
    for (const p of pos) {
      const t0 = T.words[p.k >= 0 ? p.k : -p.k] - (p.k >= 0 ? 0 : 0.15), appear = ease(win(t, t0, t0 + 0.35));
      let a = appear * (p.k < 0 ? 0.5 : act === p.k ? 1 : act > p.k ? 0.75 : 0.55); if (p.k >= 0) a = lerp(a, appear, lit);
      text(p.s, p.x, p.y + 10 * (1 - easeOut(appear)), 'left', fs, 700, p.k >= 0 ? INK : TEAL, a);
    }
    // the underline slides from one name to the next as the story moves on
    if (act >= 0) { const ws = pos.filter((p) => p.k >= 0); let k = act, prev = Math.max(0, act - 1), m = ease(win(t, T.active[act], T.active[act] + 0.5));
      const A = ws[prev], B = ws[k], u = act === 0 ? { x: B.x, w: B.w, y: B.y } : { x: lerp(A.x, B.x, m), w: lerp(A.w, B.w, m), y: lerp(A.y, B.y, m) };
      const ua = (act === 0 ? ease(win(t, T.active[0], T.active[0] + 0.4)) : 1) * (1 - lit);
      g.fillStyle = rgba(TEAL, 0.95 * ua); g.fillRect(u.x, u.y + 10, u.w, 4); }
  };

  let size = '';
  function render(time, w, h) {
    const t = reduced ? T.end : clamp(time, 0, T.end), key = h > w ? 'P' : 'L', L = LAY[key], { trails, town } = W[key];
    if (`${w}x${h}` !== size) { size = `${w}x${h}`; renderer.setSize(w, h, false); hud.width = w; hud.height = h; tex.dispose(); /* a new size needs new texture storage: three keeps the first size otherwise, and the switch of orientation would stretch the old picture */ }
    const sc0 = w / L.W, [camX0, camY0] = L.cam(t);
    // the close look: a brief zoom into one building's window as its device lands, then back out as the rest light
    const Zm = T.zoom, z = ease(win(t, Zm.in[0], Zm.in[1])) * (1 - ease(win(t, Zm.out[0], Zm.out[1])));
    const fb = town.find((b) => b.k === Zm.k), fw = fb.wins.find((q) => q.slot), fx = fw.x + fw.w / 2, fy = fw.y + fw.h / 2;
    const Zk = lerp(1, Zm.Z, z), sc = sc0 * Zk;
    const px = lerp((fx - camX0) * sc0, L.focus[0] * sc0, z), py = lerp((fy - camY0) * sc0, L.focus[1] * sc0, z);
    const camX = fx - px / sc, camY = fy - py / sc;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h);
    U.uRes.value.set(w, h); U.uCam.value.set(camX, camY); U.uK.value = sc; U.uMap.value = lerp(lerp(0.35, 1, win(t, 0, 1.2)), 0.55, ease(win(t, 6, 9)));
    U.uWarm.value.set(...L.warm);

    g.save(); g.beginPath(); g.rect(0, 0, w, L.clipY * sc0); g.clip();
    g.setTransform(sc, 0, 0, sc, -camX * sc, -camY * sc);
    const townA = lerp(0.78, 1, ease(win(t, T.town[0], T.town[1])));
    drawTown(t, town, townA);
    drawTrails(t, L, trails);
    drawPath(t, L);
    const cp = drawCopies(t, L, town, fb, z);
    U.uWarmA.value = townA; U.uTealA.value = cp.landed;
    // the card: drawn stroke by stroke on the path, then typed; it never moves; it flashes teal as each copy leaves
    const op = ease(win(t, T.card[0], T.card[1]));
    if (op > 0) { const [x, y, cw, ch] = L.card, chars = Math.floor(win(t, T.type[0], T.type[1]) * CODE_LEN);
      g.globalCompositeOperation = 'lighter'; glow(x + cw / 2, y + ch / 2, 190, TEAL, (0.05 + 0.1 * cp.flash) * op); g.globalCompositeOperation = 'source-over';
      drawCard(x, y, cw, ch, op, chars, t < T.type[1] + 0.5 && Math.floor(t * 4) % 2 === 0, Math.min(1, cp.flash)); }
    // the stage labels, under (or beside) their stage, in the world so they travel with it
    const Wd = L.words;
    for (const [s, k, t0] of [[W_EXPLORE, 'explore', T.lExplore], [W_CODE, 'code', T.lCode], [W_SHARE, 'share', T.lShare]]) {
      const [x, y, al] = Wd[k], a = ease(win(t, t0, t0 + 0.45)) * (k === 'explore' && key === 'L' ? 1 - ease(win(t, 8.4, 9.2)) : 1); text(s, x, y + 8 * (1 - easeOut(win(t, t0, t0 + 0.6))), al, Wd.size, 600, INK, 0.92 * a); }
    g.restore();

    // ---- type fixed to the frame ----
    g.setTransform(sc0, 0, 0, sc0, 0, 0);
    // during the close look, dim what sits behind the label and the title line to about 40% (design.c, v0.2), so no shape crosses the words
    if (z > 0) { const yb = L.line.base + (L.line.lead || 0) + 22, gr = g.createLinearGradient(0, 0, 0, yb + 30);
      gr.addColorStop(0, rgba(NAVY0, 0.6 * z)); gr.addColorStop(yb / (yb + 30), rgba(NAVY0, 0.6 * z)); gr.addColorStop(1, rgba(NAVY0, 0));
      g.fillStyle = gr; g.fillRect(0, 0, L.W, yb + 30); }
    { const [lx, ly, ls] = L.label; g.font = `400 ${ls}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'top';
      g.save(); g.shadowColor = rgba(NAVY0, 0.9); g.shadowBlur = 10; g.fillStyle = rgba(INK, 0.7); g.fillText(LABEL, lx, ly); g.restore(); }
    drawLine(t, L);
    tex.needsUpdate = true; renderer.render(scene, camera);
  }
  return { render, dispose() { quad.dispose(); mat.dispose(); hudMat.dispose(); tex.dispose(); renderer.dispose(); } };
}
