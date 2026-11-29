// Two beats of the Higgsfield showreel (v0.2) in one component, played as two spans; each reads on its own.
// [0, 7] "plate": a still made by an AI service fills the frame. Our code sets the title over it letter by letter on
// teal guides, measuring the width as it goes (the number is the live measurement). Then an inspector loupe enlarges
// one spot two and a half times: the picture under it goes soft, the letters stay sharp, because code redraws them at the new
// size. The picture comes from the service (2 credits); the words come from us, so they are always exact.
// [7, 15] "look": three frames our code drew each get a turn at the size of half the frame or more, one after the other
// on a strip joined by a teal line; then the new picture the service made from them; then all four in a grid at the
// largest size that fits, joined by teal lines, so the shared palette and low-poly light can be compared.
// Design: higgsfield-showreel/design.md (S = short side; amber only as solid text; teal = drawn by code; one label per
// tile, bottom left). Successor to lab/hf-plate-look (v0.1), which is left as it was.
// render(t) is a pure function of t: no randomness, every motion computed from t. Apache-2.0.
export const meta = {
  id: 'hf2-plate-look',
  title: 'A plate under a title, then our own look (v0.2)',
  beat: 'Code sets the words on a picture, so the words are always exact; shown three frames our code drew, it made a new one in the same look.',
  seconds: 15,
  sources: [
    { title: 'Higgsfield ledger (higgsfield.c): T1 and SR-15', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' },
    { title: 'The story of Agile, v0.3 frames', url: 'https://studio.agents.sovereignweb.site/productions/agile-history/' },
  ],
};

const INK = '#f4f1e8', NAVY = '#0b1420', AMBER = '#ffc857', TEAL = '#5fd0c5';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const TITLE = 'The story of Agile', COST = '2 credits', AI = 'Image made by AI', CODE = 'Drawn by code';
const SPLIT = 7;
// the three frames our code drew: crop [x0, y0, w, h] in fractions leaves out the bottom strip where that film set its
// sources and voice label; fx is where to centre a narrower window (kept clear of cut words)
const FRAMES = [
  { file: '03-royce-2.jpg', crop: [0.005, 0.012, 0.99, 0.848], fx: 0.5 },
  { file: '05-snowbird-2.jpg', crop: [0.005, 0.012, 0.99, 0.848], fx: 0.56 },
  { file: '08-spread-2.jpg', crop: [0.005, 0.012, 0.99, 0.848], fx: 0.66 },
];

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lerp = (a, b, k) => a + (b - a) * k;

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
// one picture in a rounded window, shown as it is: only the crop (uUv), the corner radius and the opacity change
const FS = `precision highp float;
uniform sampler2D map; uniform vec2 uSize; uniform vec4 uUv; uniform float uRad, uAlpha;
varying vec2 vUv;
float sdRB(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main(){
  vec2 px = vUv * uSize;
  float m = 1.0 - smoothstep(-0.8, 0.8, sdRB(px - uSize * 0.5, uSize * 0.5, uRad));
  gl_FragColor = vec4(texture2D(map, uUv.xy + vUv * uUv.zw).rgb, m * uAlpha);
}`;

const loadImg = async (url) => { const im = new Image(); im.src = url; await im.decode(); return im; };

export async function create({ canvas, THREE, reduced }) {
  const base = (f) => new URL(f, import.meta.url).href;
  const [plateImg, lookImg, ...frameImgs] = await Promise.all([
    loadImg(base('../hf-assets/t1-2-plate.webp')), loadImg(base('../hf-assets/sr15-our-look.webp')),
    ...FRAMES.map((f) => loadImg(base(`../../agile-history/v0.3/board/frames/${f.file}`))),
  ]);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(0, 1, 1, 0, -10, 10);
  const trash = [], keep = (x) => { trash.push(x); return x; };
  const quad = keep(new THREE.PlaneGeometry(1, 1));
  const tex = (img) => { const t = keep(new THREE.Texture(img)); t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; t.needsUpdate = true; return t; };

  let H = 0, W = 0;
  const picture = (img, order) => {
    const mat = keep(new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, depthTest: false, depthWrite: false,
      uniforms: { map: { value: tex(img) }, uSize: { value: new THREE.Vector2(1, 1) }, uUv: { value: new THREE.Vector4(0, 0, 1, 1) }, uRad: { value: 0 }, uAlpha: { value: 1 } } }));
    const m = new THREE.Mesh(quad, mat); m.renderOrder = order; m.frustumCulled = false; scene.add(m);
    // place at rect r (top-down pixels) showing image window win = [x0, y0, w, h] in top-down fractions
    m.userData.set = (r, win, rad, alpha) => {
      m.visible = alpha > 0.001;
      m.position.set(r.x + r.w / 2, H - r.y - r.h / 2, 0); m.scale.set(r.w, r.h, 1); mat.uniforms.uSize.value.set(r.w, r.h);
      mat.uniforms.uUv.value.set(win[0], 1 - win[1] - win[3], win[2], win[3]); mat.uniforms.uRad.value = rad; mat.uniforms.uAlpha.value = alpha;
    };
    m.userData.ia = img.naturalWidth / img.naturalHeight;
    return m;
  };
  const plate = picture(plateImg, 1);
  // the look span's four tiles: the three references, then the new picture
  const tiles = [...frameImgs.map((im, i) => ({ m: picture(im, 2), crop: FRAMES[i].crop, fx: FRAMES[i].fx, code: true })),
    { m: picture(lookImg, 2), crop: [0, 0, 1, 1], fx: 0.5, code: false }];

  // canvas layers redrawn from t: a navy ground under everything, ink (words, guides, loupe, lines) over everything
  const mkLayer = (order) => {
    const c = document.createElement('canvas'), t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
    const m = new THREE.Mesh(quad, keep(new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false })));
    m.renderOrder = order; m.frustumCulled = false; scene.add(m); return { c, t, m, ctx: c.getContext('2d') };
  };
  const ground = mkLayer(0), ink = mkLayer(6);

  // the cover window of an image (aspect ia) inside crop c, for a rect of aspect ra, centred on (fx, fy), pushed in by z
  const cover = (ia, c, ra, fx, fy, z) => {
    const ca = ia * c[2] / c[3]; let w = 1, h = 1; if (ra < ca) w = ra / ca; else h = ca / ra; w /= z; h /= z;
    const x = clamp(fx - w / 2, 0, 1 - w), y = clamp(fy - h / 2, 0, 1 - h);
    return [c[0] + x * c[2], c[1] + y * c[3], w * c[2], h * c[3]];
  };
  const rrect = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  // the two labels of design.md section 3: "made by AI" a solid ink pill with navy words; "Drawn by code" a teal
  // outline pill with teal words. (x, yb) is the pill's bottom-left corner.
  const pill = (c, text, x, yb, fs, kind, alpha) => {
    if (alpha <= 0.001) return;
    c.save(); c.globalAlpha = alpha; c.font = `600 ${fs}px ${FONT}`; c.textBaseline = 'middle';
    const tw = c.measureText(text).width, ph = Math.round(fs * 1.55), pw = tw + fs * 1.1, y0 = yb - ph;
    rrect(c, x, y0, pw, ph, ph / 2);
    if (kind === 'ai') { c.fillStyle = INK; c.fill(); c.fillStyle = NAVY; }
    else { c.fillStyle = 'rgba(11,20,32,0.78)'; c.fill(); c.strokeStyle = TEAL; c.lineWidth = 2; c.stroke(); c.fillStyle = TEAL; }
    c.fillText(text, x + fs * 0.55, y0 + ph / 2 + fs * 0.05); c.restore();
    return pw;
  };

  let lay = null;
  const layout = (w, h) => {
    const port = h > w, s = Math.min(w, h) / 720, C = ink.ctx;
    const safe = port ? h * 0.75 : h * 0.8;
    // the title: 64 px at S = 720, smaller only if it would not fit, never under 56
    let fs = Math.round(64 * s); C.font = `600 ${fs}px ${FONT}`;
    const fit = (w * 0.86) / C.measureText(TITLE).width; if (fit < 1) fs = Math.max(Math.round(56 * s), Math.floor(fs * fit));
    C.font = `600 ${fs}px ${FONT}`;
    const tw = C.measureText(TITLE).width, tx = Math.round((w - tw) / 2), ty = Math.round(port ? h * 0.617 : h * 0.665);
    const xs = []; for (let i = 0; i <= TITLE.length; i++) xs.push(tx + C.measureText(TITLE.slice(0, i)).width);
    const mt = C.measureText('Agile'), asc = mt.actualBoundingBoxAscent || fs * 0.72, desc = mt.actualBoundingBoxDescent || fs * 0.2;
    const xm = C.measureText('x'), xh = xm.actualBoundingBoxAscent || fs * 0.53;
    // the plate's window: in portrait pushed in so the horizon sits above the caption band
    const pz = port ? 1.25 : 1, pfx = port ? 0.62 : 0.5, pfy = port ? 0.634 : 0.6;
    // the look span: a strip of large tiles, then a 2x2 grid at the largest size that fits above the captions
    const m = 16 * s, g = 36 * s;
    const strip = port ? { w: w - 2 * m, h: 800 * s, gap: 40 * s } : { w: 960 * s, h: safe - 2 * m, gap: 56 * s };
    strip.cy = safe / 2;
    let gh = (safe - 2 * m - g) / 2, gw = (w - 2 * m - g) / 2;
    if (port) gh = Math.min(gh, gw / 0.7); else gw = Math.min(gw, gh * 2.1);
    const gx0 = (w - 2 * gw - g) / 2, gy0 = (safe - 2 * gh - g) / 2;
    const grid = [0, 1, 2, 3].map((i) => ({ x: gx0 + (i % 2) * (gw + g), y: gy0 + Math.floor(i / 2) * (gh + g), w: gw, h: gh }));
    lay = { port, s, safe, fs, tx, ty, xs, asc, desc, xh, pz, pfx, pfy, strip, grid, gx0, gy0, gw, gh, g, label: Math.round(28 * s), pad: 12 * s };
  };

  // span "plate" ----------------------------------------------------------------------------------------------------
  const T_GUIDE = 1.1, T_TYPE = 1.6, DT = 0.12, T_DONE = T_TYPE + TITLE.length * DT, T_CODE = 3.9, T_LOUPE = 4.3;
  const spanPlate = (t, w, h) => {
    const { s, port, xs, ty, fs, asc, desc, xh, pad, label, safe } = lay, C = ink.ctx;
    for (const k of tiles) k.m.visible = false;
    const r = { x: 0, y: 0, w, h }, win = cover(1280 / 720, [0, 0, 1, 1], w / h, lay.pfx, lay.pfy, lay.pz * (1 + 0.05 * clamp(t / 7)));
    plate.userData.set(r, win, 0, 1);

    // the label and the price, bottom left of the picture where the captions leave it clear
    pill(C, AI, pad, safe - pad, label, 'ai', 1);
    const ca = sstep(0.5, 0.9, t);
    if (ca > 0) { C.save(); C.globalAlpha = ca; C.font = `600 ${Math.round(48 * s)}px ${FONT}`; C.fillStyle = AMBER; C.textBaseline = 'alphabetic'; C.fillText(COST, pad + 4 * s, safe - pad - label * 1.55 - 14 * s); C.restore(); }

    // the guides the code measures: baseline (solid), x-height and cap height (dashed), a tick at each letter's edge,
    // and above the title a dimension line whose number is the width measured so far
    const n = clamp(Math.floor((t - T_TYPE) / DT) + 1, 0, TITLE.length), x0 = xs[0], x1 = xs[TITLE.length], ext = 28 * s;
    const gA = sstep(T_GUIDE, T_GUIDE + 0.4, t), dashA = gA * (1 - 0.75 * sstep(T_LOUPE - 0.2, T_LOUPE + 0.5, t));
    if (gA > 0) {
      const reach = lerp(x0 - ext, x1 + ext, sstep(T_GUIDE, T_GUIDE + 0.5, t));
      C.save(); C.strokeStyle = TEAL; C.lineWidth = 2;
      C.globalAlpha = 0.9 * gA * (1 - 0.4 * sstep(T_LOUPE, T_LOUPE + 0.5, t)); C.beginPath(); C.moveTo(x0 - ext, ty + 0.5); C.lineTo(reach, ty + 0.5); C.stroke();
      C.setLineDash([5 * s, 6 * s]); C.globalAlpha = 0.7 * dashA;
      for (const yy of [ty - asc, ty - xh]) { C.beginPath(); C.moveTo(x0 - ext, Math.round(yy) + 0.5); C.lineTo(reach, Math.round(yy) + 0.5); C.stroke(); }
      C.setLineDash([]); C.globalAlpha = 0.85 * dashA;
      for (let i = 0; i <= n; i++) { C.beginPath(); C.moveTo(Math.round(xs[i]) + 0.5, ty + 7 * s); C.lineTo(Math.round(xs[i]) + 0.5, ty + 17 * s); C.stroke(); }
      // the dimension line
      const dy = Math.round(ty - asc - 26 * s) + 0.5, xe = xs[n];
      if (n > 0) {
        C.globalAlpha = gA; C.beginPath(); C.moveTo(x0, dy); C.lineTo(xe, dy); C.moveTo(x0 + 0.5, dy - 8 * s); C.lineTo(x0 + 0.5, dy + 8 * s); C.moveTo(xe, dy - 8 * s); C.lineTo(xe, dy + 8 * s); C.stroke();
        C.font = `600 ${Math.round(24 * s)}px ${FONT}`; C.fillStyle = TEAL; C.textBaseline = 'middle';
        const num = `${Math.round(xe - x0)} px`, nw = C.measureText(num).width, nx = Math.min(xe + 10 * s, w - nw - 16 * s);
        C.fillText(num, nx, dy - (nx < xe + 10 * s ? 22 * s : 0));
      }
      C.restore();
    }
    // the title, set letter by letter
    C.save(); C.font = `600 ${fs}px ${FONT}`; C.textBaseline = 'alphabetic'; C.fillStyle = INK;
    C.shadowColor = 'rgba(5,10,18,0.7)'; C.shadowBlur = 16 * s;
    for (let i = 0; i < n; i++) C.fillText(TITLE[i], xs[i], ty);
    C.shadowBlur = 0;
    for (let i = 0; i < n; i++) {
      const age = t - (T_TYPE + i * DT), a = 1 - sstep(0.1, 0.5, age); if (a <= 0 || TITLE[i] === ' ') continue;
      C.globalAlpha = a; C.strokeStyle = TEAL; C.lineWidth = 2; C.strokeRect(Math.round(xs[i]) - 1.5, Math.round(ty - asc) - 4.5 * s, Math.round(xs[i + 1] - xs[i]) + 3, asc + desc + 8 * s);
    }
    C.globalAlpha = 1;
    const caretA = sstep(T_TYPE - 0.4, T_TYPE - 0.1, t) * (1 - sstep(T_DONE + 0.4, T_DONE + 0.6, t));
    if (caretA > 0) { const blink = n < TITLE.length ? 1 : (Math.sin(t * 9) > -0.2 ? 1 : 0.2); C.globalAlpha = caretA * blink; C.fillStyle = TEAL; C.fillRect(xs[n] + 3 * s, ty - asc - 2 * s, 3 * s, asc + desc + 4 * s); }
    C.restore();
    pill(C, CODE, Math.round(xs[0]), port ? ty - asc - 62 * s : ty + desc + 24 * s + label * 1.55, label, 'code', sstep(T_CODE, T_CODE + 0.35, t));

    // the inspector: a teal square on the letters, and the same spot enlarged two and a half times in a circle. The picture is
    // enlarged as pixels and goes soft; the letters are drawn again by code at that size and stay sharp.
    const la = sstep(T_LOUPE, T_LOUPE + 0.45, t);
    if (la > 0) {
      const ai = TITLE.indexOf('Agile'), M = 2.5, R = (port ? 175 : 155) * s, half = R / M;
      const sx = lerp((xs[ai] + xs[ai + 1]) / 2, (xs[TITLE.length - 2] + xs[TITLE.length]) / 2, sstep(T_LOUPE + 0.4, 6.7, t)), sy = ty + (port ? 0 : 2) * s;
      const cx = clamp(sx + (port ? -40 : 40) * s, R + 20 * s, w - R - 20 * s), cy = ty - asc - (port ? 330 : 215) * s;
      C.save(); C.globalAlpha = la; C.strokeStyle = TEAL; C.lineWidth = 2;
      C.strokeRect(Math.round(sx - half) + 0.5, Math.round(sy - half) + 0.5, Math.round(2 * half), Math.round(2 * half));
      const ang = Math.atan2(cy - sy, cx - sx), nx = -Math.sin(ang), ny = Math.cos(ang);
      C.beginPath(); C.moveTo(sx + nx * half, sy + ny * half); C.lineTo(cx + nx * R, cy + ny * R); C.moveTo(sx - nx * half, sy - ny * half); C.lineTo(cx - nx * R, cy - ny * R); C.stroke();
      C.restore();
      const grow = 0.5 + 0.5 * sstep(T_LOUPE, T_LOUPE + 0.45, t), Rg = R * grow;
      C.save(); C.globalAlpha = la; C.beginPath(); C.arc(cx, cy, Rg, 0, 6.283); C.clip();
      C.fillStyle = NAVY; C.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      C.translate(cx, cy); C.scale(M, M); C.translate(-sx, -sy);
      C.imageSmoothingEnabled = true; C.imageSmoothingQuality = 'high';
      C.drawImage(plateImg, r.x - win[0] / win[2] * r.w, r.y - win[1] / win[3] * r.h, r.w / win[2], r.h / win[3]);
      C.setTransform(1, 0, 0, 1, 0, 0);
      // the letters at the enlarged size, set again from the same measured positions
      C.font = `600 ${fs * M}px ${FONT}`; C.fillStyle = INK; C.textBaseline = 'alphabetic';
      for (let i = 0; i < TITLE.length; i++) C.fillText(TITLE[i], cx + (xs[i] - sx) * M, cy + (ty - sy) * M);
      C.restore();
      C.save(); C.globalAlpha = la; C.strokeStyle = TEAL; C.lineWidth = 2; C.beginPath(); C.arc(cx, cy, Rg, 0, 6.283); C.stroke(); C.restore();
    }
  };

  // span "look" -----------------------------------------------------------------------------------------------------
  const MOVES = [0.95, 2.2, 3.45], MOVE = 0.4, T_GRID = 5.15, GRID_IN = 0.75, T_JOIN = 6.0;
  const spanLook = (T, w, h) => {
    const t = T - SPLIT, { s, strip, grid, pad, label, g, gx0, gy0, gw, gh } = lay, C = ink.ctx;
    plate.visible = false;
    const c = MOVES.reduce((a, m) => a + sstep(m, m + MOVE, t), 0);
    const stripRect = (i) => ({ x: w / 2 - strip.w / 2 + (i - c) * (strip.w + strip.gap), y: strip.cy - strip.h / 2, w: strip.w, h: strip.h });
    // the strip's joining line, through the gaps between tiles
    const sA = 1 - sstep(T_GRID - 0.1, T_GRID + 0.3, t);
    if (sA > 0) {
      C.save(); C.globalAlpha = sA; C.strokeStyle = TEAL; C.lineWidth = 2; C.beginPath();
      for (let i = 0; i < 3; i++) { const a = stripRect(i), y = Math.round(strip.cy) + 0.5; C.moveTo(a.x + a.w, y); C.lineTo(a.x + a.w + strip.gap, y); }
      C.stroke(); C.restore();
    }
    tiles.forEach((k, i) => {
      const gi = sstep(T_GRID + i * 0.07, T_GRID + GRID_IN + i * 0.07, t), a = stripRect(i), b = grid[i];
      // a slow push on the tile that has the turn, so a held picture is not a frozen slide
      const own = i === 3 ? clamp((t - 3.45) / 2) : clamp((t - (i ? MOVES[i - 1] : 0)) / 1.4), z = 1 + 0.035 * own;
      const ia = k.m.userData.ia, wa = cover(ia, k.crop, a.w / a.h, k.fx, 0.5, z), wb = cover(ia, k.crop, b.w / b.h, k.fx, 0.5, 1);
      const r = { x: lerp(a.x, b.x, gi), y: lerp(a.y, b.y, gi), w: lerp(a.w, b.w, gi), h: lerp(a.h, b.h, gi) };
      const win = [0, 1, 2, 3].map((j) => lerp(wa[j], wb[j], gi));
      const on = r.x + r.w > -4 && r.x < w + 4;
      // at rest only the tile whose turn it is shows; a neighbour fades in as the strip slides to it
      const vis = on ? Math.max(gi, 1 - sstep(0.45, 0.9, Math.abs(i - c))) : 0;
      k.m.userData.set(r, win, 10 * s, vis);
      if (vis > 0.001) pill(C, k.code ? CODE : AI, r.x + pad, r.y + r.h - pad, label, k.code ? 'code' : 'ai', vis);
    });
    // the grid's joining lines: from the three references along the gutters to the centre, then on along the new
    // picture's top and left edges, so each reference is joined to it
    const p = sstep(T_JOIN, T_JOIN + 0.9, t);
    if (p > 0) {
      const cx = Math.round(gx0 + gw + g / 2) + 0.5, cy = Math.round(gy0 + gh + g / 2) + 0.5, xL = gx0, yT = gy0, xR = gx0 + 2 * gw + g, yB = gy0 + 2 * gh + g;
      const a1 = clamp(p * 2), a2 = clamp(p * 2 - 1);
      C.save(); C.strokeStyle = TEAL; C.lineWidth = 2; C.beginPath();
      C.moveTo(xL, cy); C.lineTo(lerp(xL, cx, a1), cy); C.moveTo(cx, yT); C.lineTo(cx, lerp(yT, cy, a1));
      if (a2 > 0) { C.moveTo(cx, cy); C.lineTo(lerp(cx, xR, a2), cy); C.moveTo(cx, cy); C.lineTo(cx, lerp(cy, yB, a2)); }
      C.stroke();
      if (a1 >= 1) { C.fillStyle = TEAL; C.beginPath(); C.arc(cx, cy, 5 * s, 0, 6.283); C.fill(); }
      C.restore();
    }
  };

  const render = (time, w, h) => {
    let t = clamp(time, 0, meta.seconds);
    if (reduced) t = t < SPLIT ? 6.2 : 14.5;
    if (w !== W || h !== H) {
      W = w; H = h; renderer.setSize(w, h, false); cam.right = w; cam.top = h; cam.updateProjectionMatrix();
      for (const l of [ground, ink]) { l.c.width = w; l.c.height = h; l.t.dispose(); l.m.position.set(w / 2, h / 2, 0); l.m.scale.set(w, h, 1); }
      layout(w, h);
      const G = ground.ctx, gr = G.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#12263a'); gr.addColorStop(1, '#0b1420');
      G.fillStyle = gr; G.fillRect(0, 0, w, h); ground.t.needsUpdate = true;
    }
    const C = ink.ctx; C.setTransform(1, 0, 0, 1, 0, 0); C.clearRect(0, 0, w, h);
    if (t < SPLIT) spanPlate(t, w, h); else spanLook(t, w, h);
    ink.t.needsUpdate = true;
    renderer.clear(); renderer.render(scene, cam);
  };
  const dispose = () => { for (const x of trash) x.dispose(); renderer.dispose(); };
  return { render, dispose };
}
