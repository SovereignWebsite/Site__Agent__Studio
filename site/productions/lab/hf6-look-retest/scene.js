// The Higgsfield showreel, v0.5 (vertical first, full frame): "Our own look" and "A fair retest" in one component of
// 19.8 seconds, played as two spans timed to the voice at natural speed.
// [0, 5.9] look: three frames our code drew fill the whole canvas in turn (0.7 s or so each), each revealed by a thin
// teal wipe, with a "Drawn by code" pill; at 3.0 the picture the service made from them (SR-15) fills it, "Image made
// by AI"; from about 3.8 it shrinks into the bottom right of a full-bleed 2x2 grid (4 px gutters) with the three
// references, and teal lines grow along the gutters to join them, so the shared look can be compared.
// The references are 480 px frames: each is sampled with a Catmull-Rom (bicubic) filter, given a light unsharp mask,
// a fine grain and a gentle push, which hides some of the softness.
// [5.9, 19.8] retest: the still T1-2 fills the frame, motionless; at 1.2 it moves to the bottom half and the clip made
// from it (SR-17) arrives playing in the top half. At 4.2 code alone gives the still motion (glow breathing, haze
// drifting, cloud light stirring), with its breath set to the clip's loop so the two plates move in step. At 6.9 the
// 80 credits grow as a bar across the top; at 8.5 the 2 as a bar across the bottom, and the 80 is cut into forty
// pieces the size of the 2. At 11.0 a teal line runs round the bottom half: that motion is drawn by code.
// Design: higgsfield-showreel/design.md, and the full-frame rule (agent/learnings.md). render(t) is a pure function of t.
// Apache-2.0. By c.productions.
export const meta = {
  id: 'hf6-look-retest',
  title: 'Higgsfield v0.5: our look, then a fair retest (full frame)',
  beat: 'Shown three frames our code drew, it made a new one in the same look; the retest from the good plate is faithful, but it cost 80 credits, forty stills, for motion our code can add to the 2-credit still.',
  seconds: 19.8,
  sources: [
    { title: 'Higgsfield ledger (higgsfield.c): SR-15, SR-17 and T1', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' },
    { title: 'The story of Agile, v0.3 frames', url: 'https://studio.agents.sovereignweb.site/productions/agile-history/' },
  ],
};

const INK = '#f4f1e8', NAVY = '#0b1420', AMBER = '#ffc857', TEAL = '#5fd0c5';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const AI_IMG = 'Image made by AI', AI_VID = 'Video made by AI', CODE = 'Drawn by code', CODE_M = 'Drawn by code: the motion';
const SPLIT = 5.9;
const COLS = 6, ROWS = 4, NF = 24, CLIP_S = 5.04; // manifest.json, sr17-sheet-480.webp

// the three frames our code drew; crop [x0, y0, w, h] (top-down fractions) leaves out the bottom strip where that film
// set its sources and voice label. fx: where a narrow (vertical) window starts and ends its slow pan.
const REFS = [
  { file: '03-royce-2.jpg', crop: [0.005, 0.012, 0.99, 0.848], fx: [0.36, 0.44], fxL: 0.4 },
  { file: '05-snowbird-2.jpg', crop: [0.005, 0.012, 0.99, 0.848], fx: [0.5, 0.58], fxL: 0 },
  { file: '08-spread-2.jpg', crop: [0.005, 0.012, 0.99, 0.848], fx: [0.7, 0.76], fxL: 0.6 },
];

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
const lerpA = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
// One shader for every picture. uCell: the picture's cell in the texture (x, y, w, h, GL uv; a sprite sheet frame or the
// whole image). uWin: the window of that cell shown (x, y bottom-up, w, h). Sampling is Catmull-Rom (9 taps), clamped
// inside the cell, plus an unsharp mask (uSharp) and a fine grain (uGrain). uAmp > 0 turns on the code motion.
const FS = `precision highp float;
uniform sampler2D map; uniform vec2 uTex; uniform vec4 uCell, uWin; uniform float uSharp, uGrain, uAlpha, uAmp, uT;
varying vec2 vUv;
vec2 lo, hi;
vec3 tx(vec2 p){ return texture2D(map, clamp(p, lo, hi)).rgb; }
vec3 cr(vec2 uv){
  vec2 sp = uv * uTex, tp = floor(sp - 0.5) + 0.5, f = sp - tp;
  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f), w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f);
  vec2 w12 = w1 + w2, o12 = w2 / w12, a = (tp - 1.0) / uTex, b = (tp + o12) / uTex, c = (tp + 2.0) / uTex;
  return tx(vec2(a.x, a.y)) * w0.x * w0.y + tx(vec2(b.x, a.y)) * w12.x * w0.y + tx(vec2(c.x, a.y)) * w3.x * w0.y
       + tx(vec2(a.x, b.y)) * w0.x * w12.y + tx(vec2(b.x, b.y)) * w12.x * w12.y + tx(vec2(c.x, b.y)) * w3.x * w12.y
       + tx(vec2(a.x, c.y)) * w0.x * w3.y + tx(vec2(b.x, c.y)) * w12.x * w3.y + tx(vec2(c.x, c.y)) * w3.x * w3.y;
}
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.03 + vec2(17.0, 9.0); a *= 0.5; } return s; }
void main(){
  vec2 px = 1.5 / uTex; lo = uCell.xy + px; hi = uCell.xy + uCell.zw - px;
  vec2 iuv = uWin.xy + vUv * uWin.zw, uv = iuv;   // position in the picture, bottom-up
  float T = uT, sky = 0.0;
  if (uAmp > 0.0) { // the sky stirs: a slow sideways displacement above the horizon only
    sky = smoothstep(0.32, 0.5, iuv.y);
    uv.x += (fbm(vec2(iuv.x * 2.5 + T * 0.09, iuv.y * 5.0)) - 0.5) * 0.02 * sky * uAmp;
  }
  vec2 suv = uCell.xy + uv * uCell.zw;
  vec3 c = cr(suv);
  if (uSharp > 0.0) {
    vec2 d = 1.0 / uTex;
    vec3 bl = 0.25 * (tx(suv + vec2(d.x, 0.0)) + tx(suv - vec2(d.x, 0.0)) + tx(suv + vec2(0.0, d.y)) + tx(suv - vec2(0.0, d.y)));
    c = max(c + uSharp * (c - bl), 0.0);
  }
  if (uAmp > 0.0) {
    // the glow breathes: the warm pixels round the horizon sun, a 2.52 s breath (half the clip's 5.04 s loop, phased
    // to its brightest frames), so the two plates breathe in step
    vec2 g = vec2((iuv.x - 0.69) * 1.778, iuv.y - 0.278);
    float gm = exp(-dot(g, g) / 0.04), core = exp(-dot(g, g) / 0.007);
    float warm = clamp((c.r - c.b) * 2.5, 0.0, 1.0);
    float br = 0.5 + 0.5 * cos(6.2831853 * (T - 1.1) / 2.52);
    c *= 1.0 + uAmp * (0.95 * br - 0.35) * gm * warm;
    c += uAmp * br * core * 0.07 * vec3(1.0, 0.58, 0.2);
    // cloud light: the teal of the sky brightens and fades in patches that drift to the right
    float teal = clamp((c.g + c.b - 2.0 * c.r) * 3.0, 0.0, 1.0);
    c += uAmp * sky * teal * (fbm(vec2(iuv.x * 3.0 - T * 0.07, iuv.y * 4.0)) - 0.45) * 0.5 * c;
    // haze: two low-frequency layers drifting at different speeds across a band on the horizon
    float band = exp(-pow((iuv.y - 0.25) / 0.13, 2.0));
    float h1 = smoothstep(0.4, 0.8, fbm(vec2(iuv.x * 2.0 - T * 0.06, iuv.y * 6.0 + 3.0)));
    float h2 = smoothstep(0.44, 0.84, fbm(vec2(iuv.x * 3.4 + T * 0.035 + 7.0, iuv.y * 9.0 - T * 0.012)));
    float haze = uAmp * band * (0.45 * h1 + 0.28 * h2);
    vec3 hc = mix(vec3(0.46, 0.52, 0.60), vec3(1.0, 0.66, 0.34), clamp(gm * 2.0, 0.0, 1.0));
    c = 1.0 - (1.0 - c) * (1.0 - hc * haze);
  }
  c += (hash(floor(gl_FragCoord.xy) + floor(uT * 24.0) * vec2(37.0, 17.0)) - 0.5) * uGrain;
  gl_FragColor = vec4(c, uAlpha);
}`;

const loadImg = async (url) => { const im = new Image(); im.src = url; await im.decode(); return im; };

export async function create({ canvas, THREE, reduced }) {
  const base = (f) => new URL(f, import.meta.url).href;
  const [lookImg, plateImg, sheetImg, ...refImgs] = await Promise.all([
    loadImg(base('../hf-assets/sr15-our-look.webp')), loadImg(base('../hf-assets/t1-2-plate-hq.webp')), loadImg(base('../hf-assets/sr17-sheet-480.webp')),
    ...REFS.map((f) => loadImg(base(`../../agile-history/v0.3/board/frames/${f.file}`))),
  ]);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(0, 1280, 0, -720, -10, 10);
  const trash = [], keep = (x) => { trash.push(x); return x; };
  const unit = keep(new THREE.PlaneGeometry(1, 1)), quad = keep(new THREE.PlaneGeometry(2, 2));

  // a picture: a quad at a rect (top-down px) showing a window of its image
  const picture = (img, order, opt = {}) => {
    const t = keep(new THREE.Texture(img)); t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
    t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
    const u = { map: { value: t }, uTex: { value: new THREE.Vector2(img.naturalWidth, img.naturalHeight) }, uCell: { value: new THREE.Vector4(0, 0, 1, 1) },
      uWin: { value: new THREE.Vector4(0, 0, 1, 1) }, uSharp: { value: opt.sharp || 0 }, uGrain: { value: opt.grain || 0 }, uAlpha: { value: 1 }, uAmp: { value: 0 }, uT: { value: 0 } };
    const m = new THREE.Mesh(unit, keep(new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS, transparent: true, depthTest: false, depthWrite: false })));
    m.renderOrder = order; m.frustumCulled = false; m.visible = false; scene.add(m);
    // win: [x0, y0, w, h] in top-down fractions of the cell
    m.userData = { u, ia: opt.ia || img.naturalWidth / img.naturalHeight, set(r, win, alpha = 1) {
      m.visible = alpha > 0.001 && r[2] > 0.5 && r[3] > 0.5; if (!m.visible) return;
      m.position.set(r[0] + r[2] / 2, -(r[1] + r[3] / 2), 0); m.scale.set(r[2], r[3], 1);
      u.uWin.value.set(win[0], 1 - win[1] - win[3], win[2], win[3]); u.uAlpha.value = alpha;
    } };
    return m;
  };
  const refs = refImgs.map((im, i) => picture(im, 2 + i, { sharp: 0.55, grain: 0.03 }));
  const look = picture(lookImg, 6, { sharp: 0.2, grain: 0.02 });
  const plate = picture(plateImg, 2, { grain: 0.012 });
  const clip = picture(sheetImg, 3, { sharp: 0.45, grain: 0.02, ia: 16 / 9 });
  const all = [...refs, look, plate, clip];

  // every word and code-drawn mark: one canvas over the pictures (premultiplied)
  const hudCv = document.createElement('canvas'), C = hudCv.getContext('2d'), hudTex = keep(new THREE.CanvasTexture(hudCv));
  hudTex.minFilter = THREE.LinearFilter; hudTex.generateMipmaps = false; hudTex.premultiplyAlpha = true; hudTex.colorSpace = THREE.NoColorSpace;
  const hud = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: hudTex } },
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: 'varying vec2 v; void main(){ v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 v; void main(){ gl_FragColor = texture2D(map, v); }' })));
  hud.frustumCulled = false; hud.renderOrder = 20; scene.add(hud);

  // the cover window of an image (aspect ia) inside crop c, for a rect of aspect ra, centred on (fx, fy), pushed in by z
  const cover = (ia, c, ra, fx, fy, z) => {
    const ca = ia * c[2] / c[3]; let w = 1, h = 1; if (ra < ca) w = ra / ca; else h = ca / ra; w /= z; h /= z;
    const x = clamp(fx - w / 2, 0, 1 - w), y = clamp(fy - h / 2, 0, 1 - h);
    return [c[0] + x * c[2], c[1] + y * c[3], w * c[2], h * c[3]];
  };
  const rrect = (x, y, w, h, r) => { C.beginPath(); C.moveTo(x + r, y); C.arcTo(x + w, y, x + w, y + h, r); C.arcTo(x + w, y + h, x, y + h, r); C.arcTo(x, y + h, x, y, r); C.arcTo(x, y, x + w, y, r); C.closePath(); };
  // design.md section 3: "made by AI" a solid ink pill with navy words; "Drawn by code" a teal outline pill with teal words
  // on navy at 80%. (x, yb) is the pill's bottom-left corner. Returns its width.
  let S = 1;
  const pill = (text, x, yb, kind, a) => {
    C.font = `600 ${Math.round(28 * S)}px ${FONT}`; const fs = 28 * S, tw = C.measureText(text).width, ph = Math.round(fs * 1.5), pw = tw + fs * 1.1;
    if (a <= 0.002) return pw;
    C.save(); C.globalAlpha = a; C.textBaseline = 'middle'; rrect(x, yb - ph, pw, ph, ph / 2);
    if (kind === 'ai') { C.fillStyle = INK; C.fill(); C.fillStyle = NAVY; }
    else { C.fillStyle = 'rgba(11,20,32,0.8)'; C.fill(); C.strokeStyle = TEAL; C.lineWidth = 2; C.stroke(); C.fillStyle = TEAL; }
    C.fillText(text, x + fs * 0.55, yb - ph / 2 + fs * 0.05); C.restore(); return pw;
  };
  // a cost: the number large in amber (72 px at S = 720, tabular), "credits" after it in ink; (x, yc) left, centre line
  const cost = (num, x, yc, a, extra) => {
    if (a <= 0.002) return;
    C.save(); C.globalAlpha = a; C.textBaseline = 'alphabetic'; C.shadowColor = 'rgba(5,10,18,0.85)'; C.shadowBlur = 14 * S;
    C.font = `600 ${Math.round(72 * S)}px ${FONT}`; C.fontVariantNumeric = 'tabular-nums'; C.fillStyle = AMBER;
    const yb = yc + 26 * S; C.fillText(num, x, yb); let nx = x + C.measureText(num).width + 12 * S;
    C.font = `600 ${Math.round(32 * S)}px ${FONT}`; C.fillStyle = INK; C.fillText('credits', nx, yb);
    if (extra) { nx += C.measureText('credits ').width + 8 * S; C.globalAlpha = a * extra.a; C.fillText(extra.text, nx, yb); }
    C.restore();
  };

  let W = 0, H = 0, port = false, PAD = 12;

  // span "look" -----------------------------------------------------------------------------------------------------
  // B[i]: the moment picture i is fully in (its wipe runs from B[i] - 0.3 to B[i]); then the grid
  const B = [0, 0.95, 1.65, 3.0], WIPE = 0.3, T_GRID = 3.8, GRID_IN = 0.6, T_JOIN = 4.4;
  const lookPics = [...refs, look];
  const fullWin = (i, t) => {
    const ia = lookPics[i].userData.ia, crop = i < 3 ? REFS[i].crop : [0, 0, 1, 1], fxs = i < 3 ? (port ? REFS[i].fx : [REFS[i].fxL, REFS[i].fxL]) : [0.45, 0.55];
    const span = (i < 3 ? B[i + 1] : T_GRID + GRID_IN) - B[i] + WIPE, k = clamp((t - B[i] + WIPE) / span);
    return cover(ia, crop, W / H, lerp(fxs[0], fxs[1], k), 0.5, 1 + 0.06 * k);
  };
  const cells = () => { const g = 4, cw = (W - g) / 2, ch = (H - g) / 2; return [0, 1, 2, 3].map((i) => [(i % 2) * (cw + g), Math.floor(i / 2) * (ch + g), cw, ch]); };
  const labelY = (r) => Math.min(r[1] + r[3], 0.7 * H) - PAD;
  const spanLook = (t) => {
    const g = sstep((t - T_GRID) / GRID_IN), cl = cells();
    // full frame, one after another, each revealed left to right behind a thin teal line
    const p = B.map((b, i) => (i === 0 ? 1 : sstep((t - b + WIPE) / WIPE)));
    let top = 0; for (let i = 0; i < 4; i++) if (p[i] > 0) top = i;
    for (let i = 0; i < 4; i++) {
      const m = lookPics[i];
      if (g > 0) { // the grid: the references sit in their cells under SR-15, which shrinks into the bottom right
        const ia = m.userData.ia, crop = i < 3 ? REFS[i].crop : [0, 0, 1, 1], fx = i < 3 ? (port ? REFS[i].fx[1] : REFS[i].fxL) : 0.55, z = 1 + 0.04 * clamp((t - T_GRID) / 2.1);
        const cw = cover(ia, crop, cl[i][2] / cl[i][3], fx, 0.5, z);
        if (i < 3) m.userData.set(cl[i], cw, 1);
        else { const r = lerpA([0, 0, W, H], cl[3], g), wa = fullWin(3, t), wb = cover(ia, crop, r[2] / r[3], fx, 0.5, z); m.userData.set(r, g >= 1 ? cw : lerpA(wa, wb, g), 1); }
        continue;
      }
      if (i < top - 1 || (i === top - 1 && p[top] >= 1) || p[i] <= 0) { m.visible = false; continue; }
      const win = fullWin(i, t);
      if (p[i] >= 1) m.userData.set([0, 0, W, H], win, 1);
      else m.userData.set([0, 0, W * p[i], H], [win[0], win[1], win[2] * p[i], win[3]], 1);
    }
    // the wipe's teal line
    if (g <= 0 && top > 0 && p[top] < 1) { C.save(); C.fillStyle = TEAL; C.fillRect(Math.round(W * p[top]) - 1, 0, 2, H); C.restore(); }
    // labels
    if (g <= 0) {
      for (let i = Math.max(0, top - 1); i <= top; i++) {
        const a = i === top ? (i === 0 ? 1 : sstep((p[i] - 0.5) / 0.3)) : 1 - sstep((p[top] - 0.25) / 0.3);
        pill(i < 3 ? CODE : AI_IMG, PAD, 0.7 * H - PAD, i < 3 ? 'code' : 'ai', a);
      }
    } else {
      const la = sstep((t - T_GRID - 0.25) / 0.35);
      for (let i = 0; i < 3; i++) pill(CODE, cl[i][0] + PAD, labelY(cl[i]), 'code', la);
      const r = lerpA([0, 0, W, H], cl[3], g); pill(AI_IMG, r[0] + PAD, labelY(r), 'ai', 1);
      // the joining lines: from the centre outwards along the gutters, then a dot where all four meet
      const j = sstep((t - T_JOIN) / 0.6);
      if (j > 0) {
        const cx = cl[1][0] - 2, cy = cl[2][1] - 2;
        C.save(); C.fillStyle = TEAL;
        C.fillRect(lerp(cx, 0, j), cy - 1, (cx - lerp(cx, 0, j)) + (lerp(cx, W, j) - cx), 2);
        C.fillRect(cx - 1, lerp(cy, 0, j), 2, (cy - lerp(cy, 0, j)) + (lerp(cy, H, j) - cy));
        C.beginPath(); C.arc(cx, cy, 6 * S * sstep(j * 3), 0, 6.2832); C.fill(); C.restore();
      }
    }
  };

  // span "retest" ---------------------------------------------------------------------------------------------------
  const R_SPLIT = 1.2, R_SPLIT_IN = 0.8, R_MOVE = 4.2, R_80 = 6.9, R_2 = 8.5, R_40 = 8.9, R_TRACE = 11.0, RATE = 80 / 1.3;
  const halves = () => { const hh = (H - 2) / 2; return { top: [0, 0, W, hh], bot: [0, H - hh, W, hh], hh }; };
  // the clip and the still share one window, so they line up; zoomed so the horizon sits above the captions
  // the clip was framed a touch higher and to the left of its still (glow centroid 0.68, 0.70 against 0.69, 0.72;
  // horizon 0.711 against 0.733, measured on the files), so its window is shifted by that much to line the two up
  const plateWin = (r, dx = 0, dy = 0) => cover(16 / 9, [0, 0, 1, 1], r[2] / r[3], 0.7 + dx, (port ? 0.768 : 0.778) + dy, port ? 2.5 : 1.5);
  const spanRetest = (u) => {
    for (const m of [...refs, look]) m.visible = false;
    const { top, bot, hh } = halves(), k = sstep((u - R_SPLIT) / R_SPLIT_IN);
    // the still: full frame, motionless; then into the bottom half; at 4.2 code gives it motion
    const fullW = cover(16 / 9, [0, 0, 1, 1], W / H, 0.7, port ? 0.86 : 0.8, port ? 1.0 : 1.0);
    const rp = lerpA([0, 0, W, H], bot, k);
    plate.userData.set(rp, k >= 1 ? plateWin(bot) : lerpA(fullW, plateWin(rp), k), 1);
    const amp = sstep((u - R_MOVE) / 0.8), pu = plate.userData.u; pu.uAmp.value = amp; pu.uT.value = u;
    // the clip: slides down into the top half, playing from the span's start; frame = floor((u mod 5.04) / 5.04 * 24)
    const rc = [0, lerp(-hh, 0, k), W, hh];
    const f = Math.floor(((u % CLIP_S) + CLIP_S) % CLIP_S / CLIP_S * NF) % NF, cu = clip.userData.u;
    cu.uCell.value.set((f % COLS) / COLS, 1 - (Math.floor(f / COLS) + 1) / ROWS, 1 / COLS, 1 / ROWS); cu.uT.value = u;
    clip.userData.set(rc, plateWin(top, -0.011, -0.023), 1);

    // the numbers' moment: the pictures dim a little and keep playing
    const dim = 0.42 * sstep((u - R_80 + 0.2) / 0.5);
    if (dim > 0) { C.save(); C.fillStyle = `rgba(11,20,32,${dim})`; C.fillRect(0, 0, W, H); C.restore(); }
    // a dark gradient at the top of each half, under its words
    const gH = (port ? 300 : 150) * S;
    for (const r of [rc, rp]) { const gr = C.createLinearGradient(0, r[1], 0, r[1] + gH); gr.addColorStop(0, 'rgba(11,20,32,0.72)'); gr.addColorStop(1, 'rgba(11,20,32,0)'); C.fillStyle = gr; C.fillRect(0, r[1], W, gH); }

    // words, each half's in its upper part (out of the 70% to 100% band, and out of the right 12% in the vertical cut)
    const x0 = 24 * S, rowY = (r) => r[1] + 52 * S, barY = (r) => r[1] + (port ? 230 : 96) * S, BH = 30 * S;
    const ca = sstep((u - R_SPLIT - 0.4) / 0.4);
    const ma = sstep((u - R_MOVE) / 0.4);
    if (port) { // vertical: the number on top, the labels stacked under it
      pill(AI_VID, x0, rowY(rc) + 104 * S, 'ai', ca);
      pill(AI_IMG, lerp(PAD, x0, k), lerp(0.7 * H - PAD, rowY(rp) + 104 * S, k), 'ai', 1);
      pill(CODE_M, x0, rowY(rp) + 162 * S, 'code', ma);
    } else { // landscape: one row per half, the number on the left, the labels on the right
      const xr = W - x0, wv = pill(AI_VID, 0, 0, 'ai', 0), wi = pill(AI_IMG, 0, 0, 'ai', 0), wc = pill(CODE_M, 0, 0, 'code', 0);
      pill(AI_VID, xr - wv, rowY(rc) + 21 * S, 'ai', ca);
      pill(AI_IMG, lerp(PAD, xr - wc - 12 * S - wi, k), lerp(0.7 * H - PAD, rowY(rp) + 21 * S, k), 'ai', 1);
      pill(CODE_M, xr - wc, rowY(rp) + 21 * S, 'code', ma);
    }
    cost('80', x0, rowY(rc), sstep((u - R_80) / 0.35), { text: '= 40 stills', a: sstep((u - R_40 - 0.6) / 0.4) });
    cost('2', x0, rowY(rp), sstep((u - R_2) / 0.35));

    // the bars, on one scale across the full width, growing at one speed; then the 80 is cut into forty pieces of 2
    const full = W - 2 * x0, bar = (r, val, t0, a) => {
      const kk = clamp((u - t0) / Math.max(0.25, val / RATE)); if (kk <= 0) return 0;
      const len = Math.max(3, full * (val / 80) * (1 - Math.pow(1 - kk, 2.2)));
      C.save(); C.globalAlpha = a; C.fillStyle = AMBER; C.fillRect(x0, barY(r), len, BH); C.restore(); return len;
    };
    bar(rc, 80, R_80, 1); bar(rp, 2, R_2, 1);
    const cut = clamp((u - R_40) / 1.0);
    if (cut > 0) {
      const n = Math.floor(cut * 39 + 1e-6), piece = full / 40;
      C.save(); C.fillStyle = NAVY; for (let i = 1; i <= n; i++) C.fillRect(Math.round(x0 + i * piece) - 1, barY(rc), 2, BH); C.restore();
    }
    // "for motion our code can add": a teal line runs once round the bottom half
    const tr = sstep((u - R_TRACE) / 0.9);
    if (tr > 0) {
      const [x, y, w, h] = rp, per = 2 * (w + h), L = tr * per, i2 = 2;
      C.save(); C.strokeStyle = TEAL; C.lineWidth = 3; C.beginPath(); C.moveTo(x + i2, y + i2);
      const pts = [[x + w - i2, y + i2], [x + w - i2, y + h - i2], [x + i2, y + h - i2], [x + i2, y + i2]]; let left = L, px = x + i2, py = y + i2;
      for (const [qx, qy] of pts) { const d = Math.hypot(qx - px, qy - py); if (left >= d) { C.lineTo(qx, qy); left -= d; px = qx; py = qy; } else { C.lineTo(px + (qx - px) * left / d, py + (qy - py) * left / d); break; } }
      C.stroke(); C.restore();
    }
  };

  const render = (time, w, h) => {
    let t = clamp(time, 0, meta.seconds);
    if (reduced) t = t < SPLIT ? 5.6 : SPLIT + 12.6;
    if (w !== W || h !== H) {
      W = w; H = h; port = h > w; S = Math.min(w, h) / 720; PAD = 12 * S;
      renderer.setSize(w, h, false); hudCv.width = w; hudCv.height = h;
      cam.left = 0; cam.right = w; cam.top = 0; cam.bottom = -h; cam.updateProjectionMatrix();
    }
    C.setTransform(1, 0, 0, 1, 0, 0); C.clearRect(0, 0, W, H); C.globalAlpha = 1;
    for (const m of all) { m.visible = false; m.userData.u.uT.value = t; }
    plate.userData.u.uAmp.value = 0;
    if (t < SPLIT) spanLook(t); else spanRetest(t - SPLIT);
    hudTex.needsUpdate = true;
    renderer.render(scene, cam);
  };
  const dispose = () => { for (const x of trash) x.dispose(); renderer.dispose(); };
  return { render, dispose };
}
