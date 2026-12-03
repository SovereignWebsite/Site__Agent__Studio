// The Higgsfield showreel, v0.6 (vertical first, one picture at a time, full frame): "Our own look" and "A fair retest"
// in one component of 19.8 seconds, played as two spans timed to the voice at natural speed (cues from the film lead,
// 3 Dec 2026).
// [0, 5.9] look: the three frames our code drew, one after another in quick cuts, each "Drawn by code"; then on "a new
// one" the picture the service made from them (SR-15) fills the frame, "Image made by AI". No grid. The references are
// 480 px frames: in the vertical cut each covers the frame edge to edge through a window that leaves out its own small
// words (the "2011 SAFe" tag, "Snowbird, Utah", the source strip), which would read blurred if enlarged; in landscape
// each is shown across the width, a blurred copy above and below.
// [5.9, 19.8] retest, one picture at a time: the T1-2 plate, still ("Image made by AI", 2 credits); a cut to the clip
// made from it (SR-17), moving, framed the same, so "faithful" can be seen; a cut to the cost ladder (drawn by code), the
// 80 credits growing on "eighty credits" and cut into forty stills of 2 on "forty stills"; then on "motion our code can
// add" the plate again, with code's own motion on it (glow breathing, haze drifting, cloud light stirring).
// Every word and pill sits between 10% and 66% of the height (Reels bar above; a two-line caption reaches about 70%).
// The plate, the clip and the references fill the whole frame in both cuts.
// Design: higgsfield-showreel/design.md. render(t) is a pure function of t. Apache-2.0. From c.productions' v0.5
// (lab/hf6-look-retest).
export const meta = {
  id: 'hf7-look-retest',
  title: 'Higgsfield v0.6: our look, then a fair retest (one picture at a time)',
  beat: 'Shown three frames our code drew, it made a new one in the same look; the retest from the good plate is faithful, but it cost 80 credits, forty stills, for motion our code can add to the 2-credit still.',
  seconds: 19.8,
  sources: [
    { title: 'Higgsfield ledger (higgsfield.c): SR-15, SR-17 and T1', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' },
    { title: 'The story of Agile, v0.3 frames', url: 'https://studio.agents.sovereignweb.site/productions/agile-history/' },
  ],
};

const INK = '#f4f1e8', NAVY = '#0b1420', NAVY2 = '#12263a', AMBER = '#ffc857', TEAL = '#5fd0c5';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const AI_IMG = 'Image made by AI', AI_VID = 'Video made by AI', CODE = 'Drawn by code', CODE_M = 'Drawn by code: the motion';
const SPLIT = 5.9;
const COLS = 6, ROWS = 4, NF = 24, CLIP_S = 5.04; // manifest.json, sr17-sheet-480.webp

// the three frames our code drew. l: the landscape window, [x0, y0, w, h] in top-down fractions, which leaves out the
// frame's own small words and its source strip; pfx: the centre of the vertical cut's window
const REFS = [
  { file: '03-royce-2.jpg', pfx: 0.32, up: 0.13, l: [0.005, 0.012, 0.99, 0.84] },
  { file: '05-snowbird-2.jpg', pfx: 0.5, up: 0.13, l: [0.0, 0.24, 1.0, 0.62] },
  { file: '08-spread-2.jpg', pfx: 0.52, up: 0.27, l: [0.0, 0.31, 1.0, 0.54] },
];
// vertical cut: the crop (leaving out the source strip at the bottom) that a window centred on pfx covers the frame
// from; pfx keeps "Snowbird, Utah" (left of 0.33) and the "2011 SAFe" tag (right of 0.68) out of the window. up: how far
// (in frame heights) the picture is lifted so its subject sits between 35% and 60% of the height; a blurred copy of it
// fills the strip it leaves at the bottom
const PCROP = [0.005, 0.012, 0.99, 0.836];

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
// One shader for every picture. uCell: the picture's cell in the texture (x, y, w, h, GL uv; a sprite sheet frame or the
// whole image). uWin: the window of that cell shown (x, y bottom-up, w, h). Sampling is Catmull-Rom (9 taps), clamped
// inside the cell, plus an unsharp mask (uSharp) and a fine grain (uGrain). uAmp > 0 turns on the code motion.
const FS = `precision highp float;
uniform sampler2D map; uniform vec2 uTex; uniform vec4 uCell, uWin; uniform float uSharp, uGrain, uAlpha, uAmp, uT, uBlur;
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
  if (uBlur > 0.0) { // the backdrop: a blurred, darkened copy of the picture, so the frame stays edge to edge
    vec3 b = vec3(0.0);
    for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) b += texture2D(map, clamp(uCell.xy + clamp(iuv + vec2(float(i), float(j)) * 0.03, 0.0, 1.0) * uCell.zw, lo, hi), uBlur).rgb;
    gl_FragColor = vec4(b / 9.0 * 0.42, uAlpha); return;
  }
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

  // a picture: a quad at a rect (top-down px) showing a window of its image; blur > 0 makes it a blurred backdrop
  const picture = (img, order, opt = {}) => {
    const t = keep(new THREE.Texture(img)); t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
    t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
    const u = { map: { value: t }, uTex: { value: new THREE.Vector2(img.naturalWidth, img.naturalHeight) }, uCell: { value: new THREE.Vector4(0, 0, 1, 1) },
      uWin: { value: new THREE.Vector4(0, 0, 1, 1) }, uSharp: { value: opt.sharp || 0 }, uGrain: { value: opt.grain || 0 }, uAlpha: { value: 1 }, uAmp: { value: 0 }, uT: { value: 0 },
      uBlur: { value: opt.blur || 0 } };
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
  const refs = refImgs.map((im, i) => picture(im, 2, { sharp: 0.55, grain: 0.03 }));
  const refBg = refImgs.map((im) => picture(im, 1, { blur: 4 }));
  const look = picture(lookImg, 2, { sharp: 0.2, grain: 0.02 });
  const plate = picture(plateImg, 2, { grain: 0.012 });
  const clip = picture(sheetImg, 3, { sharp: 0.45, grain: 0.02, ia: 16 / 9 });
  const all = [...refs, ...refBg, look, plate, clip];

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
  // words in a navy pill: runs [{ s, px, col, a }] on one line, (x, y) top left; returns the pill's height
  const runs = (rs, x, y, a) => {
    if (a <= 0.002) return 0;
    const px = Math.max(...rs.map((r) => r.px)), pad = 16 * S, gap = 0.3 * px; let tw = 0;
    const ws = rs.map((r) => { C.font = `600 ${Math.round(r.px)}px ${FONT}`; return C.measureText(r.s).width; }); tw = ws.reduce((p, q) => p + q, 0) + gap * (rs.length - 1);
    const ph = px * 1.3 + pad; C.save(); C.globalAlpha = a; rrect(x, y, tw + 2 * pad, ph, Math.min(ph / 2, 14 * S)); C.fillStyle = 'rgba(11,20,32,0.8)'; C.fill();
    let cx = x + pad; C.textBaseline = 'alphabetic'; C.fontVariantNumeric = 'tabular-nums';
    rs.forEach((r, i) => { C.font = `600 ${Math.round(r.px)}px ${FONT}`; C.fillStyle = r.col; C.globalAlpha = a * (r.a ?? 1); C.fillText(r.s, cx, y + ph / 2 + r.px * 0.36); cx += ws[i] + gap; });
    C.restore(); return ph;
  };
  const navyGround = () => { const g = C.createLinearGradient(0, 0, 0, H); g.addColorStop(0, NAVY); g.addColorStop(1, NAVY2); C.fillStyle = g; C.fillRect(0, 0, W, H); };

  let W = 0, H = 0, port = false, PAD = 12, TOP = 72, FLOOR = 530;

  // span "look" -----------------------------------------------------------------------------------------------------
  // each picture in hard cuts: refs from 0, 0.8 and 1.6; SR-15 lands on "a new one"
  const CUTS = [0, 0.8, 1.6, 3.45];
  const spanLook = (t) => {
    let i = 0; for (let k = 0; k < 4; k++) if (t >= CUTS[k]) i = k;
    const k = clamp((t - CUTS[i]) / ((i < 3 ? CUTS[i + 1] : SPLIT) - CUTS[i])); // progress through the shot: a slow push
    if (i < 3) {
      // edge to edge: the vertical cut covers the frame with a window of the frame centred on pfx, chosen to leave
      // out its small words; landscape shows the crop across the width, a blurred copy above and below
      const z = 1 + 0.05 * k;
      if (port) {
        const up = REFS[i].up * H, rh = H * z, rw = W * z;
        refs[i].userData.set([(W - rw) / 2, -up - (rh - H) / 2, rw, rh], cover(16 / 9, PCROP, W / H, REFS[i].pfx, 0.5, 1), 1);
        refBg[i].userData.set([-W * 0.1, -H * 0.1, W * 1.2, H * 1.2], cover(16 / 9, PCROP, W / H, REFS[i].pfx, 0.5, 1), 1);
        const yb = H * (1 - REFS[i].up), gr = C.createLinearGradient(0, yb - 60 * S, 0, yb + 30 * S); // soften the seam
        gr.addColorStop(0, 'rgba(11,20,32,0)'); gr.addColorStop(0.65, 'rgba(11,20,32,0.5)'); gr.addColorStop(1, 'rgba(11,20,32,0)');
        C.fillStyle = gr; C.fillRect(0, yb - 60 * S, W, 90 * S);
      }
      else {
        const win = REFS[i].l, wa = (480 * win[2]) / (270 * win[3]);
        let rw = W * z, rh = rw / wa; if (rh > H * z) { rh = H * z; rw = rh * wa; }
        refs[i].userData.set([(W - rw) / 2, 0.47 * H - rh / 2, rw, rh], win, 1);
        refBg[i].userData.set([-W * 0.1, -H * 0.1, W * 1.2, H * 1.2], cover(16 / 9, [0, 0, 1, 1], W / H, 0.5, 0.5, 1), 1);
      }
      pill(CODE, PAD + 4 * S, FLOOR - PAD, 'code', 1);
    } else {
      const win = cover(look.userData.ia, [0, 0, 1, 1], W / H, port ? lerp(0.42, 0.56, k) : 0.5, 0.5, 1 + 0.06 * k);
      look.userData.set([0, 0, W, H], win, 1);
      pill(AI_IMG, PAD + 4 * S, FLOOR - PAD, 'ai', 1);
    }
  };

  // span "retest" ---------------------------------------------------------------------------------------------------
  const R_CLIP = 3.95, R_LADDER = 6.75, R_MOTION = 11.15;          // the cuts
  const R_PLATE = 1.92, R_FAITH = 4.75, R_80 = 6.93, R_40 = 9.34, R_CODE = 11.3; // the words they land on
  // the plate and the clip share one window, so the cut shows the same picture, now moving. Both fill the frame:
  // vertical, a window round the glow, pushed in a little and taken from the bottom so the horizon sits near 66%
  // of the height, above the captions; landscape, the whole picture
  const plateRect = () => [0, 0, W, H];
  const plateWin = () => (port ? cover(16 / 9, [0, 0, 1, 1], W / H, 0.69, 1, 1.25) : [0, 0, 1, 1]);
  // the clip was framed a touch higher and to the left of its still (glow centroid 0.68, 0.70 against 0.69, 0.72,
  // horizon 0.711 against 0.733, measured on the files by c.productions), so its window is shifted by that much
  const clipWin = () => { const w = plateWin(); return [w[0] - 0.011, w[1] - 0.023, w[2], w[3]]; };
  const showPlate = (u, amp) => {
    plate.userData.set(plateRect(), plateWin(), 1);
    const pu = plate.userData.u; pu.uAmp.value = amp; pu.uT.value = u;
  };
  const spanRetest = (u) => {
    const x0 = 24 * S;
    if (u < R_CLIP) { // the plate, still
      showPlate(u, 0);
      const a = sstep((u - R_PLATE) / 0.35);
      const h1 = runs([{ s: 'The plate', px: 40 * S, col: INK }], x0, TOP, 1);
      runs([{ s: '2', px: 88 * S, col: AMBER }, { s: 'credits', px: 40 * S, col: INK }], x0, TOP + h1 + 10 * S, a);
      pill(AI_IMG, PAD + 4 * S, FLOOR - PAD, 'ai', 1);
    } else if (u < R_LADDER) { // the clip, moving, in the plate's frame
      const r = plateRect(), cu = clip.userData.u, f = Math.floor(((u % CLIP_S) + CLIP_S) % CLIP_S / CLIP_S * NF) % NF;
      cu.uCell.value.set((f % COLS) / COLS, 1 - (Math.floor(f / COLS) + 1) / ROWS, 1 / COLS, 1 / ROWS);
      clip.userData.set(r, clipWin(), 1);
      const fa = sstep((u - R_FAITH) / 0.35);
      runs([{ s: 'The clip', px: 40 * S, col: INK }, { s: 'faithful', px: 40 * S, col: AMBER, a: fa }], x0, TOP, 1);
      pill(AI_VID, PAD + 4 * S, FLOOR - PAD, 'ai', 1);
    } else if (u < R_MOTION) { // the ladder, drawn by code on navy
      navyGround();
      const full = W - 2 * x0, piece = full / 40, BH = (port ? 130 : 72) * S, RATE = 80 / 1.4;
      const yNum = TOP + (port ? 40 : 6) * S, yBar = yNum + (port ? 128 : 104) * S, yStill = yBar + BH + (port ? 150 : 96) * S;
      const num = (txt, x, yb, a, extra) => {
        if (a <= 0.002) return;
        C.save(); C.globalAlpha = a; C.textBaseline = 'alphabetic'; C.fontVariantNumeric = 'tabular-nums';
        C.font = `600 ${Math.round(96 * S)}px ${FONT}`; C.fillStyle = AMBER; C.fillText(txt, x, yb); let nx = x + C.measureText(txt).width + 14 * S;
        C.font = `600 ${Math.round(40 * S)}px ${FONT}`; C.fillStyle = INK; C.fillText('credits', nx, yb);
        if (extra) { nx += C.measureText('credits').width + 18 * S; C.globalAlpha = a * extra.a; C.fillStyle = AMBER; C.font = `600 ${Math.round(48 * S)}px ${FONT}`; C.fillText(extra.text, nx, yb); }
        C.restore();
      };
      // the 80: grows on "eighty credits", then is cut into forty pieces of 2 on "forty stills"
      const k80 = clamp((u - R_80) / 1.4), len = full * (1 - Math.pow(1 - k80, 2.2));
      const shown = k80 >= 1 ? '80' : String(Math.floor(80 * (1 - Math.pow(1 - k80, 2.2))));
      const ea = sstep((u - R_40) / 0.35);
      if (port) { num(shown, x0, yNum + 84 * S, sstep((u - R_80 + 0.1) / 0.25)); runs([{ s: '= 40 stills', px: 48 * S, col: AMBER }], x0 + 300 * S, yNum + 20 * S, ea); }
      else num(shown, x0, yNum + 84 * S, sstep((u - R_80 + 0.1) / 0.25), { text: '= 40 stills', a: ea });
      C.save(); C.globalAlpha = 0.14; C.fillStyle = INK; C.fillRect(x0, yBar, full, BH); C.restore();
      if (len > 0) { C.fillStyle = AMBER; C.fillRect(x0, yBar, len, BH); }
      const cut = clamp((u - R_40) / 0.9);
      // the cut: a gap of g at the right-hand end of each of the forty pieces, so all forty are the same width
      const g = 3 * S, n = cut > 0 ? Math.floor(cut * 40 + 1e-6) : 0;
      C.fillStyle = NAVY; for (let i = 1; i <= n; i++) C.fillRect(x0 + i * piece - g, yBar, g, BH);
      // the still: one piece, on the same scale, there from the cut
      C.save(); C.textBaseline = 'alphabetic'; C.font = `600 ${Math.round(72 * S)}px ${FONT}`; C.fillStyle = AMBER; C.fillText('2', x0, yStill);
      let nx = x0 + C.measureText('2').width + 14 * S; C.font = `600 ${Math.round(40 * S)}px ${FONT}`; C.fillStyle = INK; C.fillText('credits: the still', nx, yStill); C.restore();
      // exactly one fortieth of the 80 bar, the same height; it takes the same gap when the 80 is cut, so 40 to 1 holds
      // by width and by area before and after the cut
      C.fillStyle = AMBER; C.fillRect(x0, yStill + 24 * S, piece - (n > 0 ? g : 0), BH);
      if (port) pill(CODE, PAD + 4 * S, FLOOR - PAD, 'code', 1);
      else { const cw = pill(CODE, 0, 0, 'code', 0); pill(CODE, W - x0 - cw, TOP + 4 * S + Math.round(42 * S), 'code', 1); } // landscape: top right, clear of the bars
    } else { // the plate again, and the motion is code's
      const amp = sstep((u - R_CODE) / 0.7);
      showPlate(u, amp);
      const h1 = runs([{ s: 'The plate', px: 40 * S, col: INK }, { s: '+ code', px: 40 * S, col: TEAL, a: amp }], x0, TOP, 1);
      runs([{ s: '2', px: 88 * S, col: AMBER }, { s: 'credits', px: 40 * S, col: INK }], x0, TOP + h1 + 10 * S, 1);
      const ph = Math.round(28 * S * 1.5);
      pill(AI_IMG, PAD + 4 * S, FLOOR - PAD - ph - 10 * S, 'ai', 1);
      pill(CODE_M, PAD + 4 * S, FLOOR - PAD, 'code', amp);
    }
  };

  const render = (time, w, h) => {
    let t = clamp(time, 0, meta.seconds);
    if (reduced) t = t < SPLIT ? 5.6 : SPLIT + 12.6;
    if (w !== W || h !== H) {
      W = w; H = h; port = h > w; S = Math.min(w, h) / 720; PAD = 12 * S; TOP = Math.round(0.1 * h + 6 * S); FLOOR = Math.round(0.66 * h + PAD); // pills end at 66%: a two-line caption reaches about 70%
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
