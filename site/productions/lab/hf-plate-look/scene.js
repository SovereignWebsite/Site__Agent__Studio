// Two beats of the Higgsfield showreel in one component, played as two spans.
// [0, 8] "A plate under a title": a still made by an AI service opens out to fill the frame, kept alive by code (a slow
// push, a breathing horizon, a little dust in the light). Over its calm centre our code sets the title letter by letter
// on teal guides it measures as it goes; a loupe then shows the letters stay razor sharp while the picture under them is
// soft. The picture comes from the service; the words come from us.
// [8, 17] "Our own look": three frames our code drew light up in turn; a thin teal line of light carries their look
// across, and where it lands the new picture, made by AI from those three, opens out. A light overlay runs amber motes
// down its path; the picture itself is never repainted.
// render(t) is a pure function of t: randomness is seeded once here, every motion is computed from t. Apache-2.0.
export const meta = {
  id: 'hf-plate-look',
  title: 'A plate under a title, then our own look',
  beat: 'A still costs about two credits and our code sets the words over it, so they are always right; shown three frames our code drew, the service made a new one in the same look.',
  seconds: 17,
  sources: [
    { title: 'Higgsfield ledger (higgsfield.c): T1 and SR-15', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' },
    { title: 'The story of Agile, v0.3 frames', url: 'https://studio.agents.sovereignweb.site/productions/agile-history/' },
  ],
};

const INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5';
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const TITLE = 'The story of Agile', COST = 'about 2 credits', AI = 'Image made by AI', CODE = 'Drawn by code';
const SPLIT = 8;
// the three frames our code drew, and the part of each shown (x0, y0, w, h as fractions): the bottom strip, where
// the film set its sources and voice label, is left out, and each crop keeps 16:9
const FRAMES = [
  { file: '03-royce-2.jpg', crop: [0.06, 0.0, 0.85, 0.85] },
  { file: '05-snowbird-2.jpg', crop: [0.0, 0.0, 0.85, 0.85] },
  { file: '08-spread-2.jpg', crop: [0.15, 0.0, 0.85, 0.85] },
];
// the middle of the amber path in SR-15, in image pixels (1280 x 723), from far to near
const PATH = [[330, 97], [455, 110], [430, 127], [300, 146], [222, 170], [238, 192], [330, 207], [480, 219], [620, 238], [718, 262], [756, 292], [735, 322], [660, 352], [592, 384], [562, 422], [580, 462], [650, 506], [760, 556], [900, 610], [1050, 664], [1200, 712], [1300, 745]];

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lerp = (a, b, k) => a + (b - a) * k;
const easeOut = (u) => 1 - Math.pow(1 - clamp(u), 3);
function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
// one picture in a rounded window: cover crop and push via uUv, a breathing glow and a faint shimmer on the horizon
// (plate), a teal inner edge (frames), and a reveal that opens out from one point with a teal front (SR-15)
const FS = `precision highp float;
uniform sampler2D map; uniform vec2 uSize, uGlowUv, uRevP; uniform vec4 uUv;
uniform float uRad, uAlpha, uT, uBreath, uShimmer, uEdge, uRevR, uDim;
varying vec2 vUv;
float sdRB(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main(){
  vec2 px = vUv * uSize;
  float d = sdRB(px - uSize * 0.5, uSize * 0.5, uRad);
  float m = 1.0 - smoothstep(-0.8, 0.8, d);
  vec2 uv = uUv.xy + vUv * uUv.zw;
  float band = exp(-pow((uv.y - uGlowUv.y) * 30.0, 2.0));
  uv.x += uShimmer * band * 0.0011 * sin(uv.y * 950.0 + uT * 2.1);
  vec3 c = texture2D(map, uv).rgb;
  vec2 g = (uv - uGlowUv) * vec2(1.0, 2.8);
  c += vec3(1.0, 0.784, 0.341) * exp(-dot(g, g) * 22.0) * uBreath;
  c *= 1.0 - uDim;
  vec3 teal = vec3(0.373, 0.816, 0.773);
  c = mix(c, teal, uEdge * exp(d / 2.2) * 0.9);
  float rr = length(px - uRevP), rv = 1.0;
  if (uRevR < 9000.0) {
    rv = 1.0 - smoothstep(uRevR - 70.0, uRevR, rr);
    float fr = exp(-pow((rr - uRevR + 34.0) / 18.0, 2.0));
    c = mix(c, teal, fr * 0.75);
  }
  gl_FragColor = vec4(c, m * uAlpha * rv);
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

  const picture = (img, order) => {
    const mat = keep(new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, depthTest: false, depthWrite: false,
      uniforms: { map: { value: tex(img) }, uSize: { value: new THREE.Vector2(1, 1) }, uUv: { value: new THREE.Vector4(0, 0, 1, 1) }, uGlowUv: { value: new THREE.Vector2(-9, -9) }, uRevP: { value: new THREE.Vector2() },
        uRad: { value: 0 }, uAlpha: { value: 1 }, uT: { value: 0 }, uBreath: { value: 0 }, uShimmer: { value: 0 }, uEdge: { value: 0 }, uRevR: { value: 1e4 }, uDim: { value: 0 } } }));
    const m = new THREE.Mesh(quad, mat); m.renderOrder = order; m.frustumCulled = false; scene.add(m);
    const iw = img.naturalWidth, ih = img.naturalHeight;
    // place at rect r (top-down pixels) showing image window win = [x0, y0, w, h] in top-down fractions
    m.userData.set = (r, win, H) => {
      m.position.set(r.x + r.w / 2, H - r.y - r.h / 2, 0); m.scale.set(r.w, r.h, 1); mat.uniforms.uSize.value.set(r.w, r.h);
      mat.uniforms.uUv.value.set(win[0], 1 - win[1] - win[3], win[2], win[3]);
    };
    m.userData.iw = iw; m.userData.ih = ih; m.userData.u = mat.uniforms;
    return m;
  };
  const plate = picture(plateImg, 1), look = picture(lookImg, 3), frames = frameImgs.map((im) => picture(im, 2));

  // two overlays redrawn from t each frame: light (added) and ink (laid over)
  const mkLayer = (blend, order) => {
    const c = document.createElement('canvas'), t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
    const m = new THREE.Mesh(quad, keep(new THREE.MeshBasicMaterial({ map: t, transparent: true, blending: blend, depthTest: false, depthWrite: false })));
    m.renderOrder = order; m.frustumCulled = false; scene.add(m); return { c, t, m, ctx: c.getContext('2d') };
  };
  const ground = mkLayer(THREE.NormalBlending, 0), light = mkLayer(THREE.AdditiveBlending, 5), ink = mkLayer(THREE.NormalBlending, 6);

  // seeded once: dust in the plate's light, motes on SR-15's path
  const rnd = prng(2911);
  const dust = Array.from({ length: 240 }, () => ({ x: rnd(), y: rnd(), r: rnd(), s: rnd(), p: rnd() * 6.283, k: rnd() }));
  const motes = Array.from({ length: 420 }, () => ({ u: rnd(), o: (rnd() + rnd() + rnd() - 1.5) / 1.5, s: rnd(), p: rnd() * 6.283, k: rnd() }));
  const pulses = Array.from({ length: 18 }, (_, i) => ({ lane: i % 3, ph: rnd(), amber: rnd() < 0.5 }));
  // the path, sampled by length
  const pathPts = (() => { const out = [[...PATH[0], 0]]; let L = 0; for (let i = 1; i < PATH.length; i++) { L += Math.hypot(PATH[i][0] - PATH[i - 1][0], PATH[i][1] - PATH[i - 1][1]); out.push([...PATH[i], L]); } for (const p of out) p[2] /= L; return out; })();
  const onPath = (u) => { for (let i = 1; i < pathPts.length; i++) if (u <= pathPts[i][2] || i === pathPts.length - 1) { const a = pathPts[i - 1], b = pathPts[i], k = clamp((u - a[2]) / Math.max(1e-6, b[2] - a[2])); const tx = b[0] - a[0], ty = b[1] - a[1], n = Math.hypot(tx, ty) || 1; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), -ty / n, tx / n]; } return pathPts[0]; };

  // cover window of an image of aspect ia inside a rect of aspect ra, centred on (fx, fy), pushed in by z
  const cover = (ia, ra, fx, fy, z) => {
    let w = 1, h = 1; if (ra < ia) w = ra / ia; else h = ia / ra; w /= z; h /= z;
    return [clamp(fx - w / 2, 0, 1 - w), clamp(fy - h / 2, 0, 1 - h), w, h];
  };
  const toScreen = (r, win, fx, fy) => [r.x + (fx - win[0]) / win[2] * r.w, r.y + (fy - win[1]) / win[3] * r.h];
  const rrect = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  // a small label pill: dark glass, a coloured dot, words in ink
  const pill = (c, text, x, y, fs, align, dot, alpha) => {
    if (alpha <= 0.001) return;
    c.save(); c.globalAlpha = alpha; c.font = `600 ${fs}px ${FONT}`; c.textBaseline = 'middle';
    const tw = c.measureText(text).width, ph = fs * 1.6, pw = tw + fs * (dot ? 2.0 : 1.2), x0 = align === 'right' ? x - pw : x, y0 = y - ph / 2;
    c.fillStyle = 'rgba(8,15,24,0.72)'; rrect(c, x0, y0, pw, ph, ph / 2); c.fill();
    c.strokeStyle = dot ? dot.replace(')', ',0.55)').replace('rgb', 'rgba') : 'rgba(244,241,232,0.25)'; c.lineWidth = 1.2; c.stroke();
    let tx = x0 + fs * 0.6; if (dot) { c.fillStyle = dot; c.beginPath(); c.arc(tx + fs * 0.22, y, fs * 0.22, 0, 6.283); c.fill(); tx += fs * 0.8; }
    c.fillStyle = INK; c.fillText(text, tx, y + fs * 0.04); c.restore();
  };
  const AMBER_RGB = 'rgb(255,200,87)', TEAL_RGB = 'rgb(95,208,197)';

  let W = 0, H = 0, lay = null;
  const layout = (w, h) => {
    const port = h > w, s = Math.min(w, h) / 720, c = ink.ctx;
    const fs = Math.round(port ? 70 : 66 * s), ty = port ? h * 0.38 : h * 0.44;
    c.font = `700 ${fs}px ${FONT}`;
    const tw = c.measureText(TITLE).width, tx = (w - tw) / 2;
    const xs = []; for (let i = 0; i <= TITLE.length; i++) xs.push(tx + c.measureText(TITLE.slice(0, i)).width);
    const asc = fs * 0.72, xh = fs * 0.53;
    // beat 3
    let fr, lk, node;
    if (port) {
      const m = 30, gap = 12, fw = (w - 2 * m - 2 * gap) / 3, fh = fw * 9 / 16, fy = h * 0.15;
      fr = [0, 1, 2].map((i) => ({ x: m + i * (fw + gap), y: fy, w: fw, h: fh }));
      const lw = w - 2 * 30, lh = lw * 723 / 1280; lk = { x: 30, y: h * 0.415, w: lw, h: lh };
      node = [w / 2, fy + fh + (lk.y - fy - fh) * 0.55];
    } else {
      const fw = w * 0.142, gap = w * 0.011, fh = fw * 9 / 16, x0 = w * 0.035, cy = h * 0.42;
      fr = [0, 1, 2].map((i) => ({ x: x0 + i * (fw + gap), y: cy - fh / 2, w: fw, h: fh }));
      const lw = w * 0.44, lh = lw * 723 / 1280; lk = { x: w * 0.535, y: cy - lh / 2, w: lw, h: lh };
      node = [w * 0.5, cy + h * 0.2];
    }
    lay = { port, s, fs, ty, xs, asc, xh, fr, lk, node, label: Math.round(26 * s), safe: port ? h * 0.8 : h * 0.86 };
  };

  // beat 2 ---------------------------------------------------------------------------------------------------------
  const T_TYPE = 2.4, DT = 0.12;
  const beat2 = (t, w, h) => {
    const { port, s } = lay, L = light.ctx, C = ink.ctx;
    const g = easeOut(t / 1.3);
    const tile = port ? { w: w * 0.84 } : { w: w * 0.46 }; tile.h = tile.w * 9 / 16; tile.x = (w - tile.w) / 2; tile.y = (port ? h * 0.42 : h * 0.43) - tile.h / 2;
    const r = { x: lerp(tile.x, 0, g), y: lerp(tile.y, 0, g), w: lerp(tile.w, w, g), h: lerp(tile.h, h, g) };
    const fx = port ? 0.62 : 0.5, fy = 0.56, z = 1 + 0.055 * clamp(t / 8);
    const win = cover(1280 / 720, r.w / r.h, fx, fy, z);
    plate.visible = true; plate.userData.set(r, win, h);
    const u = plate.userData.u; u.uRad.value = lerp(14 * s, 0, g); u.uAlpha.value = 1; u.uT.value = t;
    u.uGlowUv.value.set(0.69, 1 - 0.73); u.uBreath.value = 0.07 + 0.05 * Math.sin(t * 1.1 - 0.6) + 0.02 * Math.sin(t * 2.7); u.uShimmer.value = 1;
    for (const f of frames) f.visible = false; look.visible = false;

    // dust, drifting up out of the light, in picture space so it rides the push
    const [gx, gy] = toScreen(r, win, 0.69, 0.73), sc = r.w / win[2] / 1280;
    L.globalCompositeOperation = 'lighter';
    for (const d of dust) {
      const life = (d.k * 9 + t * (0.05 + 0.05 * d.s)) % 1;
      const ix = (d.x - 0.5) * 900 + Math.sin(t * 0.3 + d.p) * 18, iy = -life * 360 + 40 * d.r;
      const x = gx + ix * sc * (0.6 + 0.6 * life), y = gy + iy * sc;
      const a = Math.sin(life * 3.1416) * (0.35 + 0.4 * Math.sin(t * (1.2 + d.s) + d.p) ** 2) * Math.exp(-Math.abs(d.x - 0.5) * 2.5) * g;
      if (a < 0.02) continue;
      const rad = (0.8 + 1.8 * d.r * d.r) * s;
      L.fillStyle = d.s < 0.75 ? `rgba(255,200,87,${a})` : `rgba(244,241,232,${a * 0.8})`; L.beginPath(); L.arc(x, y, rad, 0, 6.283); L.fill();
    }

    // the cost chip and the AI label ride the picture's corners
    const pad = 22 * s, chipY = r.y + pad + lay.label * 0.8, safeY = Math.min(r.y + r.h, lay.safe) - pad - lay.label * 0.8;
    pill(C, AI, r.x + r.w - pad, safeY, lay.label * lerp(0.85, 1, g), 'right', null, 1);
    const pop = sstep(0.55, 0.95, t); C.save(); C.translate(r.x + pad, chipY); C.scale(0.9 + 0.1 * pop, 0.9 + 0.1 * pop); pill(C, COST, 0, 0, lay.label, 'left', AMBER_RGB, pop); C.restore();

    // the title, set letter by letter on guides the code measures
    const { xs, ty, fs, asc, xh } = lay, x0 = xs[0], x1 = xs[TITLE.length];
    const n = clamp(Math.floor((t - T_TYPE) / DT) + 1, 0, TITLE.length), guide = sstep(T_TYPE - 0.5, T_TYPE, t) * (1 - sstep(5.6, 6.4, t));
    if (guide > 0) {
      C.save(); C.globalAlpha = guide * 0.85; C.strokeStyle = TEAL; C.lineWidth = 1.5;
      const ext = 30 * s, gl = lerp(0, 1, sstep(T_TYPE - 0.5, T_TYPE + 0.3, t));
      C.beginPath(); C.moveTo(x0 - ext, ty); C.lineTo(lerp(x0 - ext, x1 + ext, gl), ty); C.stroke();
      C.setLineDash([4 * s, 6 * s]); C.globalAlpha = guide * 0.5;
      for (const yy of [ty - asc, ty - xh]) { C.beginPath(); C.moveTo(x0 - ext, yy); C.lineTo(lerp(x0 - ext, x1 + ext, gl), yy); C.stroke(); }
      C.setLineDash([]);
      // ticks at each letter's measured edge
      C.globalAlpha = guide * 0.7;
      for (let i = 0; i <= n; i++) { C.beginPath(); C.moveTo(xs[i], ty + 6 * s); C.lineTo(xs[i], ty + 14 * s); C.stroke(); }
      C.restore();
    }
    C.save(); C.font = `700 ${fs}px ${FONT}`; C.textBaseline = 'alphabetic';
    C.shadowColor = 'rgba(5,10,18,0.55)'; C.shadowBlur = 18 * s;
    for (let i = 0; i < n; i++) { C.fillStyle = INK; C.fillText(TITLE[i], xs[i], ty); }
    C.shadowBlur = 0;
    for (let i = 0; i < n; i++) {
      const age = t - (T_TYPE + i * DT), a = 1 - sstep(0, 0.45, age); if (a <= 0 || TITLE[i] === ' ') continue;
      C.globalAlpha = a * guide; C.strokeStyle = TEAL; C.lineWidth = 1.5; C.strokeRect(xs[i] - 1, ty - asc - 4 * s, xs[i + 1] - xs[i] + 2, asc + 4 * s + fs * 0.22);
    }
    C.globalAlpha = 1;
    // the caret
    const caretA = sstep(T_TYPE - 0.4, T_TYPE - 0.1, t) * (1 - sstep(5.0, 5.3, t));
    if (caretA > 0) {
      const typing = t > T_TYPE && n < TITLE.length, blink = typing ? 1 : (Math.sin(t * 9) > -0.2 ? 1 : 0.15);
      C.globalAlpha = caretA * blink; C.fillStyle = TEAL; C.fillRect(xs[n] + 3 * s, ty - asc - 2 * s, 3 * s, asc + fs * 0.26);
    }
    C.restore();

    // an inspector, the way a layout tool shows a detail: a teal square on the letters, and beside it the same spot
    // enlarged three times. The letter edges stay razor sharp; the picture under them goes soft and grainy.
    const la = sstep(5.3, 5.9, t);
    if (la > 0) {
      const ai = TITLE.indexOf('Agile'), M = 2.2, R = (port ? 92 : 84) * s, half = R / M;
      const sx = lerp(xs[ai] + (xs[ai + 1] - xs[ai]) * 0.5, xs[TITLE.length - 1], sstep(6.0, 7.9, t)), sy = ty - asc * 0.45;
      const cx = clamp(sx + (port ? -30 : 110) * s, R + 20 * s, w - R - 20 * s), cy = ty - asc - (port ? 150 : 120) * s;
      C.save(); C.globalAlpha = la; C.strokeStyle = TEAL; C.lineWidth = 1.5 * s;
      C.strokeRect(sx - half, sy - half, 2 * half, 2 * half);
      // two lines from the square to the enlarged view
      const ang = Math.atan2(cy - sy, cx - sx), nx = -Math.sin(ang), ny = Math.cos(ang);
      C.globalAlpha = la * 0.6; C.beginPath(); C.moveTo(sx + nx * half, sy + ny * half); C.lineTo(cx + nx * R, cy + ny * R); C.moveTo(sx - nx * half, sy - ny * half); C.lineTo(cx - nx * R, cy - ny * R); C.stroke();
      C.restore();
      const grow = 0.6 + 0.4 * easeOut((t - 5.3) / 0.6);
      C.save(); C.globalAlpha = la; C.beginPath(); C.arc(cx, cy, R * grow, 0, 6.283); C.clip();
      C.fillStyle = '#0b1420'; C.fillRect(cx - R, cy - R, 2 * R, 2 * R); C.imageSmoothingQuality = 'high';
      C.translate(cx, cy); C.scale(M, M); C.translate(-sx, -sy);
      C.imageSmoothingEnabled = true; C.drawImage(plateImg, r.x - win[0] / win[2] * r.w, r.y - win[1] / win[3] * r.h, r.w / win[2], r.h / win[3]);
      C.font = `700 ${fs}px ${FONT}`; C.fillStyle = INK; for (let i = 0; i < TITLE.length; i++) C.fillText(TITLE[i], xs[i], ty);
      C.restore();
      C.save(); C.globalAlpha = la; C.strokeStyle = TEAL; C.lineWidth = 2.5 * s; C.beginPath(); C.arc(cx, cy, R * grow, 0, 6.283); C.stroke(); C.restore();
    }
  };

  // beat 3 ---------------------------------------------------------------------------------------------------------
  const T_LIT = [0.9, 1.3, 1.7], T_RUN = 0.9, T_CROSS = [2.4, 3.2], T_REV = [3.0, 5.0];
  const threadPts = (i) => {
    const { fr, node, lk, port } = lay, f = fr[i], a = [f.x + f.w / 2, f.y + f.h], drop = port ? (node[1] - a[1]) * 0.6 : (node[1] - a[1]) * 0.75;
    return [a, [a[0], a[1] + drop], [node[0] - (port ? 0 : 30 * lay.s), node[1]], node];
  };
  const crossPts = () => {
    const { node, lk, port } = lay;
    return port ? [node, [node[0], node[1] + 40 * lay.s], [lk.x + lk.w / 2, lk.y - 50 * lay.s], [lk.x + lk.w / 2, lk.y]]
      : [node, [node[0] + 60 * lay.s, node[1]], [lk.x - 50 * lay.s, lk.y + lk.h / 2], [lk.x, lk.y + lk.h / 2]];
  };
  const bez = (p, u) => { const v = 1 - u; return [0, 1].map((k) => v * v * v * p[0][k] + 3 * v * v * u * p[1][k] + 3 * v * u * u * p[2][k] + u * u * u * p[3][k]); };
  const strokeBez = (c, p, u0, u1) => { c.beginPath(); const N = 48; for (let j = 0; j <= N; j++) { const q = bez(p, lerp(u0, u1, j / N)); j ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); } c.stroke(); };
  const glowLine = (c, p, u0, u1, a, wd) => {
    if (u1 <= u0 || a <= 0) return;
    c.strokeStyle = `rgba(95,208,197,${0.16 * a})`; c.lineWidth = wd * 5; strokeBez(c, p, u0, u1);
    c.strokeStyle = `rgba(95,208,197,${0.35 * a})`; c.lineWidth = wd * 2.2; strokeBez(c, p, u0, u1);
    c.strokeStyle = `rgba(200,250,244,${0.9 * a})`; c.lineWidth = wd; strokeBez(c, p, u0, u1);
  };
  const dot = (c, x, y, rad, rgb, a) => { const g = c.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(0.3, `rgba(${rgb},${a * 0.45})`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(x - rad, y - rad, 2 * rad, 2 * rad); };

  const beat3 = (T, w, h) => {
    const t = T - SPLIT, { s, fr, lk, port } = lay, L = light.ctx, C = ink.ctx;
    plate.visible = false; L.globalCompositeOperation = 'lighter';
    // the three frames our code drew
    fr.forEach((r, i) => {
      const m = frames[i], u = m.userData.u, a = sstep(-0.25 + i * 0.15, 0.35 + i * 0.15, t), lit = sstep(T_LIT[i], T_LIT[i] + 0.25, t);
      const rr = { x: r.x, y: r.y + (1 - a) * 14 * s, w: r.w, h: r.h };
      m.visible = true; m.userData.set(rr, FRAMES[i].crop, h);
      u.uRad.value = 8 * s; u.uAlpha.value = a; u.uEdge.value = lit * (0.55 + 0.25 * Math.sin((t - T_LIT[i]) * 3.0) ** 2) * (1 - 0.4 * sstep(5, 7, t)); u.uDim.value = 0.15 * (1 - lit);
      if (lit > 0) dot(L, r.x + r.w / 2, r.y + r.h, 60 * s * lit, '95,208,197', 0.35 * lit);
    });
    const codeA = sstep(0.5, 0.9, t), lbY = port ? fr[0].y - lay.label * 1.3 : fr[0].y - lay.label * 1.25;
    pill(C, CODE, fr[0].x, lbY, lay.label, 'left', TEAL_RGB, codeA);

    // threads from each frame meet at a node, and one line crosses to where the new picture will be
    const lw = 1.8 * s;
    for (let i = 0; i < 3; i++) { const p = threadPts(i), k = easeOut((t - T_LIT[i]) / T_RUN); glowLine(L, p, 0, k, 1, lw); }
    const cp = crossPts(), kc = easeOut((t - T_CROSS[0]) / (T_CROSS[1] - T_CROSS[0]));
    glowLine(L, cp, 0, kc, 1, lw * 1.25);
    const nodeA = sstep(T_LIT[2] + T_RUN * 0.6, T_CROSS[0], t);
    if (nodeA > 0) dot(L, lay.node[0], lay.node[1], 26 * s, '95,208,197', 0.8 * nodeA);
    // pulses carry the look across: teal and amber, one lane per frame, all the way into the picture
    if (t > T_CROSS[0]) for (const p of pulses) {
      const per = 2.2, ph = ((t - T_CROSS[0]) / per + p.ph) % 1, startOk = t - T_CROSS[0] > ph * per * 0.0;
      const along = ph * 2; let q;
      if (along < 1) { if (along > easeOut((t - T_LIT[p.lane]) / T_RUN)) continue; q = bez(threadPts(p.lane), along); }
      else { if (along - 1 > kc) continue; q = bez(cp, along - 1); }
      const fade = sstep(0, 0.08, ph) * (1 - sstep(0.92, 1, ph));
      if (startOk) dot(L, q[0], q[1], 10 * s, p.amber ? '255,200,87' : '160,240,232', 0.9 * fade * sstep(T_CROSS[0], T_CROSS[0] + 0.6, t));
    }

    // the new picture, opening out from where the line lands
    const rev = sstep(T_REV[0], T_REV[1], t), z = 1 + 0.04 * sstep(T_REV[0], 9, t);
    const win = cover(1280 / 723, lk.w / lk.h, 0.5, 0.5, z), lu = look.userData.u;
    look.visible = rev > 0; look.userData.set(lk, win, h);
    const entry = port ? [lk.w / 2, lk.h] : [0, lk.h / 2]; // in the shader's bottom-up pixels
    lu.uRad.value = 10 * s; lu.uAlpha.value = 1; lu.uRevP.value.set(entry[0], entry[1]);
    lu.uRevR.value = rev >= 1 ? 1e4 : lerp(0, Math.hypot(lk.w, lk.h) * 1.05 + 70, rev);
    lu.uEdge.value = 0.35 * sstep(T_REV[1] - 0.4, T_REV[1] + 0.4, t) * (1 - sstep(6.5, 8.5, t)) + 0.08;
    if (kc > 0.95) { const e = port ? [lk.x + lk.w / 2, lk.y] : [lk.x, lk.y + lk.h / 2]; dot(L, e[0], e[1], 70 * s, '95,208,197', 0.5 * (1 - sstep(T_REV[1], T_REV[1] + 1.5, t)) + 0.15); }
    pill(C, AI, lk.x + lk.w - 16 * s, lk.y + lk.h - 16 * s - lay.label * 0.8, lay.label, 'right', null, sstep(T_REV[1] - 0.5, T_REV[1], t));

    // a light overlay: amber motes run down the path towards us; the picture under them is left as it is
    const ma = sstep(T_REV[1] - 0.6, T_REV[1] + 0.8, t);
    if (ma > 0) {
      L.save(); rrect(L, lk.x, lk.y, lk.w, lk.h, 10 * s); L.clip();
      const kx = lk.w / win[2] / 1280, ky = lk.h / win[3] / 723, k = kx, ox = lk.x - win[0] / win[2] * lk.w, oy = lk.y - win[1] / win[3] * lk.h;
      for (const m of motes) {
        const u = (m.u + t * (0.035 + 0.02 * m.s)) % 1, q = onPath(u), spread = (4 + 70 * u * u) * m.o;
        const x = ox + (q[0] + q[2] * spread) * kx, y = oy + (q[1] + q[3] * spread) * ky;
        const a = ma * Math.sin(u * 3.1416) ** 0.5 * (0.25 + 0.5 * Math.sin(t * (2 + 2 * m.s) + m.p) ** 2) * (1 - Math.abs(m.o) * 0.5);
        dot(L, x, y, (1.5 + 5 * u * (0.4 + m.k)) * k * 1.6, '255,214,130', a * 0.55);
      }
      // a slow swell of light travels down the path, and a few bright runners with short trails ride it
      for (let j = 0; j < 2; j++) {
        const u0 = ((t - T_REV[1]) * 0.11 + j * 0.5) % 1;
        for (let i = 0; i < 9; i++) { const u = u0 - i * 0.012; if (u < 0) continue; const q = onPath(u); dot(L, ox + q[0] * kx, oy + q[1] * ky, (30 + 120 * u) * kx, '255,190,90', 0.14 * ma * Math.sin(clamp(u) * 3.1416)); }
      }
      L.lineCap = 'round';
      for (const m of motes.slice(0, 46)) {
        const u = (m.k + t * (0.06 + 0.03 * m.s)) % 1, q = onPath(u), q2 = onPath(Math.max(0, u - 0.025)), spread = (3 + 46 * u * u) * m.o;
        const x = ox + (q[0] + q[2] * spread) * kx, y = oy + (q[1] + q[3] * spread) * ky, x2 = ox + (q2[0] + q2[2] * spread) * kx, y2 = oy + (q2[1] + q2[3] * spread) * ky;
        const a = ma * Math.sin(u * 3.1416) * (0.6 + 0.4 * m.s), g = L.createLinearGradient(x2, y2, x, y);
        g.addColorStop(0, 'rgba(255,200,87,0)'); g.addColorStop(1, `rgba(255,236,190,${a})`);
        L.strokeStyle = g; L.lineWidth = (1.2 + 2.4 * u) * kx * 1.4; L.beginPath(); L.moveTo(x2, y2); L.lineTo(x, y); L.stroke();
        dot(L, x, y, (4 + 9 * u) * kx * 1.4, '255,240,200', a);
      }
      L.restore();
    }
  };

  const render = (time, w, h) => {
    let t = clamp(time, 0, meta.seconds);
    if (reduced) t = t < SPLIT ? 7.2 : 16.5;
    if (w !== W || h !== H) {
      W = w; H = h; renderer.setSize(w, h, false); cam.right = w; cam.top = h; cam.updateProjectionMatrix();
      for (const l of [ground, light, ink]) { l.c.width = w; l.c.height = h; l.t.dispose(); l.m.position.set(w / 2, h / 2, 0); l.m.scale.set(w, h, 1); }
      layout(w, h);
      // a quiet navy ground for beat 3, with a cool lift behind where the new picture will be
      const G = ground.ctx, lk = lay.lk, cx = lk.x + lk.w / 2, cy = lk.y + lk.h / 2, g = G.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.7);
      g.addColorStop(0, '#163049'); g.addColorStop(0.5, '#12263a'); g.addColorStop(1, '#0b1420'); G.fillStyle = g; G.fillRect(0, 0, w, h); ground.t.needsUpdate = true;
    }
    light.ctx.setTransform(1, 0, 0, 1, 0, 0); light.ctx.globalCompositeOperation = 'source-over'; light.ctx.fillStyle = '#000'; light.ctx.fillRect(0, 0, w, h);
    ink.ctx.setTransform(1, 0, 0, 1, 0, 0); ink.ctx.clearRect(0, 0, w, h);
    if (t < SPLIT) beat2(t, w, h); else beat3(t, w, h);
    light.t.needsUpdate = true; ink.t.needsUpdate = true;
    renderer.clear(); renderer.render(scene, cam);
  };
  const dispose = () => { for (const x of trash) x.dispose(); renderer.dispose(); };
  return { render, dispose };
}
