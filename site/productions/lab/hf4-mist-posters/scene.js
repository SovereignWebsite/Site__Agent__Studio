// Two beats of the Higgsfield showreel (v0.4, vertical first) in one 22 second component, played as two spans; each
// reads on its own.
// [0, 10] "mist": the mist loop (T3, 14.5 credits) fills the whole frame and plays frame by frame on t, cover-fit and
// softened a little (a small blur in the shader, wider in the vertical cut where the 480 px frames are enlarged more).
// Over it our code sets the opening card of one of our films, "How we refresh a session", and draws its teal rule.
// From about 6 s a counter drawn by code shows the loop repeating: one row of 24 ticks per pass, one tick per frame,
// and beside it what it cost: "14.5 credits, once".
// [10, 22] "posters": three posters made by the service, each large in turn. On the first two, our code types the title
// over the picture; on the third the model painted the title itself, and the camera pushes in until its letters go
// soft, because they are pixels. Then all three side by side (stacked in the vertical cut) to compare the two ways.
// Design: higgsfield-showreel/design.md (S = short side; amber only as solid text; teal = drawn by code; one label per
// tile, bottom left). render(t) is a pure function of t: no randomness, every motion computed from t. Apache-2.0.
export const meta = {
  id: 'hf4-mist-posters',
  title: 'A mist loop behind our words, then posters (v0.4)',
  beat: 'A mist loop made once for fourteen credits plays behind our own title card and loops for free; then three posters, two titled by our code and one with the title painted in by the model, compared side by side.',
  seconds: 22,
  sources: [
    { title: 'Higgsfield ledger (higgsfield.c): T3, T4, SR-03', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' },
  ],
};

const INK = '#f4f1e8', NAVY = '#0b1420', AMBER = '#ffc857', TEAL = '#5fd0c5';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const FILM = 'How we refresh a session', FILM_LINES = ['How we refresh', 'a session'];
const W_VID = 'Video made by AI', W_IMG = 'Image made by AI', W_CODE = 'Drawn by code', W_CODE_T = 'Drawn by code: the title';
const W_PAINT = 'Image made by AI: title painted by the model', COST = '14.5 credits, once';
const SPLIT = 10, LOOP = 5.2, FRAMES = 24;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lerp = (a, b, k) => a + (b - a) * k;

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
// one picture in a rounded window: uUv is the window in texture space (bottom-up), uClip keeps blur taps inside one
// sheet frame, uBlur is the blur radius in texture units (0 for none)
const FS = `precision highp float;
uniform sampler2D map; uniform vec2 uSize, uBlur; uniform vec4 uUv, uClip; uniform float uRad, uAlpha, uDim;
varying vec2 vUv;
float sdRB(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
vec3 tap(vec2 uv){ return texture2D(map, clamp(uv, uClip.xy, uClip.zw)).rgb; }
void main(){
  vec2 px = vUv * uSize;
  float m = 1.0 - smoothstep(-0.8, 0.8, sdRB(px - uSize * 0.5, uSize * 0.5, uRad));
  vec2 uv = uUv.xy + vUv * uUv.zw;
  vec3 c = tap(uv) * 0.2;
  if (uBlur.x > 0.0) {
    for (int i = 0; i < 8; i++) { float a = float(i) * 0.7854; vec2 d = vec2(cos(a), sin(a)) * uBlur;
      c += tap(uv + d) * 0.06 + tap(uv + d * 2.0) * 0.04; }
  } else c = tap(uv);
  gl_FragColor = vec4(c * uDim, m * uAlpha);
}`;

const loadImg = async (url) => { const im = new Image(); im.src = url; await im.decode(); return im; };

export async function create({ canvas, THREE, reduced }) {
  const asset = (f) => new URL(`../hf-assets/${f}`, import.meta.url).href;
  const [mistImg, agileImg, galaxyImg, paintImg] = await Promise.all(
    ['t3-mist-sheet-480.webp', 't4-poster.webp', 't4-poster-galaxy.webp', 'sr03-poster-title.webp'].map((f) => loadImg(asset(f))));

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(0, 1, 1, 0, -10, 10);
  const trash = [], keep = (x) => { trash.push(x); return x; };
  const quad = keep(new THREE.PlaneGeometry(1, 1));
  const tex = (img) => { const t = keep(new THREE.Texture(img)); t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; t.needsUpdate = true; return t; };

  let W = 0, H = 0;
  const picture = (img, order) => {
    const mat = keep(new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, depthTest: false, depthWrite: false,
      uniforms: { map: { value: tex(img) }, uSize: { value: new THREE.Vector2(1, 1) }, uUv: { value: new THREE.Vector4(0, 0, 1, 1) },
        uClip: { value: new THREE.Vector4(0, 0, 1, 1) }, uBlur: { value: new THREE.Vector2(0, 0) }, uRad: { value: 0 }, uAlpha: { value: 1 }, uDim: { value: 1 } } }));
    const m = new THREE.Mesh(quad, mat); m.renderOrder = order; m.frustumCulled = false; scene.add(m);
    // r: rect in top-down pixels; win: [x0, y0, w, h] in top-down fractions of the texture
    m.userData.set = (r, win, rad, alpha, o = {}) => {
      m.visible = alpha > 0.001;
      m.position.set(r.x + r.w / 2, H - r.y - r.h / 2, 0); m.scale.set(r.w, r.h, 1); mat.uniforms.uSize.value.set(r.w, r.h);
      mat.uniforms.uUv.value.set(win[0], 1 - win[1] - win[3], win[2], win[3]); mat.uniforms.uRad.value = rad; mat.uniforms.uAlpha.value = alpha;
      const c = o.clip || [0, 0, 1, 1]; mat.uniforms.uClip.value.set(c[0], 1 - c[1] - c[3], c[0] + c[2], 1 - c[1]);
      mat.uniforms.uBlur.value.set(o.blur ? o.blur[0] : 0, o.blur ? o.blur[1] : 0); mat.uniforms.uDim.value = o.dim ?? 1;
    };
    return m;
  };
  const mist = picture(mistImg, 1);
  // the posters: u, v place our title in the picture (centre, baseline, as fractions); fx, fy centre the crop
  const POSTERS = [
    { m: picture(agileImg, 2), img: agileImg, ia: 640 / 333, title: 'The story of Agile', u: 0.5, v: 0.24, fx: 0.5, fy: 0.3, label: W_IMG },
    { m: picture(galaxyImg, 2), img: galaxyImg, ia: 1200 / 624, title: 'A galaxy of agents', u: 0.5, v: 0.54, fx: 0.5, fy: 0.5, label: W_IMG },
    { m: picture(paintImg, 2), img: paintImg, ia: 1200 / 624, title: null, fx: 0.2, fy: 0.0, label: W_PAINT },
  ];

  const mkLayer = (order) => {
    const c = document.createElement('canvas'), t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
    const m = new THREE.Mesh(quad, keep(new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false })));
    m.renderOrder = order; m.frustumCulled = false; scene.add(m); return { c, t, m, ctx: c.getContext('2d') };
  };
  const ground = mkLayer(0), ink = mkLayer(6);

  // the cover window of a picture of aspect ia for a rect of aspect ra, centred on (fx, fy), pushed in by z
  const cover = (ia, ra, fx, fy, z) => {
    let w = 1, h = 1; if (ra < ia) w = ra / ia; else h = ia / ra; w /= z; h /= z;
    return [clamp(fx - w / 2, 0, 1 - w), clamp(fy - h / 2, 0, 1 - h), w, h];
  };
  const rrect = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  // design.md section 3: "made by AI" a solid ink pill, navy words; "Drawn by code" a teal outline pill, teal words.
  // (x, yb) is the bottom-left corner. If the words do not fit in maxW the pill takes two lines, broken after the colon.
  const pill = (c, text, x, yb, fs, kind, alpha, maxW = 1e9) => {
    if (alpha <= 0.001) return 0;
    c.save(); c.globalAlpha = alpha; c.font = `600 ${fs}px ${FONT}`; c.textBaseline = 'middle';
    let lines = [text]; if (c.measureText(text).width + fs * 1.1 > maxW && text.includes(': ')) { const k = text.indexOf(': '); lines = [text.slice(0, k + 1), text.slice(k + 2)]; }
    const tw = Math.max(...lines.map((l) => c.measureText(l).width)), lh = fs * 1.2, ph = Math.round(fs * 0.35 + lh * lines.length), pw = tw + fs * 1.1, y0 = yb - ph;
    rrect(c, x, y0, pw, ph, Math.min(ph / 2, fs * 0.78));
    if (kind === 'ai') { c.fillStyle = INK; c.fill(); c.fillStyle = NAVY; }
    else { c.fillStyle = 'rgba(11,20,32,0.78)'; c.fill(); c.strokeStyle = TEAL; c.lineWidth = 2; c.stroke(); c.fillStyle = TEAL; }
    lines.forEach((l, i) => c.fillText(l, x + fs * 0.55, y0 + fs * 0.175 + lh * (i + 0.5) + fs * 0.05));
    c.restore(); return ph;
  };

  let L = null;
  const layout = (w, h) => {
    const port = h > w, s = Math.min(w, h) / 720, C = ink.ctx, safe = port ? h * 0.75 : h * 0.8, m = 16 * s;
    // the film's title card: one line in landscape, its own two lines in portrait, 68 px at S = 720 (56 at least)
    const lines = port ? FILM_LINES : [FILM];
    let fs = Math.round(68 * s); C.font = `600 ${fs}px ${FONT}`;
    const widest = Math.max(...lines.map((l) => C.measureText(l).width)), fit = (w * 0.86) / widest;
    if (fit < 1) fs = Math.max(Math.round(56 * s), Math.floor(fs * fit));
    const tcy = port ? h * 0.36 : h * 0.37;
    // posters: one large tile at a time on a horizontal strip, then three side by side (stacked in portrait)
    const big = port ? { w: w - 2 * m, h: 760 * s } : { w: Math.min(w - 2 * m, (safe - 2 * m) * 1.92), h: safe - 2 * m };
    big.x = (w - big.w) / 2; big.y = (safe - big.h) / 2 + (port ? 0 : 0); big.gap = 48 * s;
    let row;
    if (port) { const g = 24 * s, th = (safe - 2 * m - 2 * g) / 3; row = [0, 1, 2].map((i) => ({ x: m, y: m + i * (th + g), w: w - 2 * m, h: th })); }
    else { const g = 20 * s, tw = (w - 2 * m - 2 * g) / 3, th = Math.min(tw / 1.3, safe - 2 * m); row = [0, 1, 2].map((i) => ({ x: m + i * (tw + g), y: (safe - th) / 2, w: tw, h: th })); }
    L = { port, s, safe, m, lines, fs, tcy, big, row, label: Math.round(28 * s), small: Math.round(24 * s), pad: 12 * s };
  };

  // span "mist" ----------------------------------------------------------------------------------------------------
  const T_TITLE = 0.7, T_RULE = 1.3, T_CODE = 2.4, T_COUNT = 5.8;
  const spanMist = (t, w, h) => {
    const { s, port, safe, lines, fs, tcy, pad, label, small } = L, C = ink.ctx;
    for (const p of POSTERS) p.m.visible = false;
    // the frame of the clip at t (manifest: floor((t mod 5.2) / 5.2 * 24)), cut out of the 6 x 4 sheet
    const f = Math.floor(((t % LOOP) / LOOP) * FRAMES) % FRAMES, col = f % 6, rowi = Math.floor(f / 6);
    const win = cover(16 / 9, w / h, port ? 0.42 : 0.5, 0.5, 1), fx = (col + win[0]) / 6, fy = (rowi + win[1]) / 4;
    const inset = 1.5 / 2880, insetY = 1.5 / 1080;
    const blurTex = (port ? 1.2 : 0.8); // in source pixels of one 480 x 270 frame
    mist.userData.set({ x: 0, y: 0, w, h }, [fx, fy, win[2] / 6, win[3] / 4], 0, sstep(0, 0.6, t),
      { clip: [col / 6 + inset, rowi / 4 + insetY, 1 / 6 - 2 * inset, 1 / 4 - 2 * insetY], blur: [blurTex / 2880, blurTex / 1080], dim: 1 });

    // the title card, set by code: fades up and rises a little, then its thin teal rule draws out from the centre
    const ta = sstep(T_TITLE, T_TITLE + 0.8, t), lh = fs * 1.12, y0 = tcy - (lines.length - 1) * lh / 2 + (1 - ta) * 14 * s;
    C.save(); C.font = `600 ${fs}px ${FONT}`; C.textAlign = 'center'; C.textBaseline = 'alphabetic'; C.fillStyle = INK; C.globalAlpha = ta;
    C.shadowColor = 'rgba(5,10,18,0.75)'; C.shadowBlur = 18 * s;
    lines.forEach((l, i) => C.fillText(l, w / 2, y0 + i * lh));
    C.restore();
    C.save(); C.font = `600 ${fs}px ${FONT}`; const tw = Math.max(...lines.map((l) => C.measureText(l).width)); C.restore();
    const ra = sstep(T_RULE, T_RULE + 0.8, t), ry = Math.round(y0 + (lines.length - 1) * lh + fs * 0.42) + 0.5;
    if (ra > 0) { C.save(); C.strokeStyle = TEAL; C.lineWidth = 2; C.beginPath(); C.moveTo(w / 2 - tw / 2 * ra, ry); C.lineTo(w / 2 + tw / 2 * ra, ry); C.stroke(); C.restore(); }
    C.save(); C.font = `600 ${label}px ${FONT}`; const cw = C.measureText(W_CODE).width + label * 1.1; C.restore();
    pill(C, W_CODE, Math.round(w / 2 - cw / 2), ry + 26 * s + label * 1.55, label, 'code', sstep(T_CODE, T_CODE + 0.4, t));

    // the one label of the one tile (the whole frame), bottom left above the caption band
    const vh = pill(C, W_VID, pad, safe - pad, label, 'ai', sstep(0.2, 0.6, t));

    // the counter: one row per pass of the loop, 24 ticks, one per frame of the clip, lit as each frame plays
    const ca = sstep(T_COUNT, T_COUNT + 0.5, t);
    if (ca > 0) {
      const n = Math.floor(t / LOOP) + 1, rows = [];
      for (let k = Math.max(1, n - 2); k <= n; k++) rows.push(k);
      const tick = 7 * s, tg = 3 * s, bar = FRAMES * tick + (FRAMES - 1) * tg, nameW = 108 * s, rh = 46 * s;
      const blockW = nameW + bar, x0 = port ? pad + 4 * s : w - pad - blockW - 8 * s;
      const yLast = port ? safe - pad - vh - 40 * s : safe - pad - 8 * s;
      C.save(); C.globalAlpha = ca; C.textBaseline = 'middle';
      // the cost, once, above the rows: amber as solid text, at the floor
      C.font = `600 ${small}px ${FONT}`; C.fillStyle = AMBER;
      C.fillText(COST, x0, yLast - rows.length * rh - 10 * s);
      rows.forEach((k, i) => {
        const y = yLast - (rows.length - 1 - i) * rh - rh / 2, cur = k === n, lit = cur ? f + 1 : FRAMES;
        const ra2 = cur ? 1 : 0.7, enter = cur && n > 1 ? sstep(0, 0.35, t - (n - 1) * LOOP) : 1;
        C.globalAlpha = ca * ra2 * enter;
        C.font = `600 ${Math.round(28 * s)}px ${FONT}`; C.fillStyle = cur ? TEAL : INK; C.fontVariantNumeric = 'tabular-nums';
        C.fillText(`loop ${k}`, x0, y);
        for (let j = 0; j < FRAMES; j++) {
          const on = j < lit; C.fillStyle = TEAL; C.globalAlpha = ca * enter * (on ? ra2 : 0.22);
          C.fillRect(Math.round(x0 + nameW + j * (tick + tg)), Math.round(y - 11 * s), Math.round(tick), Math.round(22 * s));
        }
        if (cur) { C.globalAlpha = ca; C.fillStyle = INK; C.fillRect(Math.round(x0 + nameW + f * (tick + tg)), Math.round(y - 15 * s), Math.round(tick), Math.round(30 * s)); }
      });
      C.restore();
    }
  };

  // span "posters" -------------------------------------------------------------------------------------------------
  const TURN = [0, 3.4, 6.8], SLIDE = 0.55, DT = 0.07, T_TYPE = [0.55, 4.05], T_ROW = 9.2, ROW_IN = 0.9;
  // the painted title in SR-03: the camera pushes in on it until its letters go soft
  const T_ZOOM = 7.6, PAINT = { fx: 0.2, fy: 0.11, w: 0.38 };
  const spanPosters = (T, w, h) => {
    const t = T - SPLIT, { s, port, big, row, pad, label, small } = L, C = ink.ctx;
    mist.visible = false;
    const c = sstep(TURN[1] - SLIDE, TURN[1], t) + sstep(TURN[2] - SLIDE, TURN[2], t);
    const ri = sstep(T_ROW, T_ROW + ROW_IN, t);
    POSTERS.forEach((p, i) => {
      // the tile whose turn it is (SR-03) shrinks from the strip into its slot; the other two grow in place in theirs,
      // so no tile crosses another on its way
      const b = row[i], last = i === 2, grow = last ? 1 : 0.86 + 0.14 * sstep(0.78, 1, ri);
      const a = last || ri === 0 ? { x: big.x + (i - c) * (big.w + big.gap), y: big.y, w: big.w, h: big.h }
        : { x: b.x + b.w * (1 - grow) / 2, y: b.y + b.h * (1 - grow) / 2, w: b.w * grow, h: b.h * grow };
      const r = { x: lerp(a.x, b.x, ri), y: lerp(a.y, b.y, ri), w: lerp(a.w, b.w, ri), h: lerp(a.h, b.h, ri) };
      // while it has its turn a tile pushes in slowly; SR-03 pushes in hard on its painted title
      const zIn = sstep(T_ZOOM, T_ZOOM + 1.3, t), own = clamp((t - TURN[i]) / 3.4);
      // the push on SR-03 stops when its painted title fills the tile's width (about 38% of the picture's width)
      const zMax = Math.max(1.1, cover(p.ia, a.w / a.h, 0.5, 0.5, 1)[2] / PAINT.w);
      const zp = i === 2 ? lerp(1.02, zMax, zIn) : 1 + 0.04 * own;
      const fxA = i === 2 ? lerp(p.fx, PAINT.fx, sstep(T_ZOOM, T_ZOOM + 1.3, t)) : p.fx, fyA = i === 2 ? lerp(0.35, PAINT.fy, sstep(T_ZOOM, T_ZOOM + 1.3, t)) : p.fy;
      const wa = cover(p.ia, a.w / a.h, fxA, fyA, zp), wb = cover(p.ia, b.w / b.h, p.fx, p.fy, 1);
      const win = [0, 1, 2, 3].map((j) => lerp(wa[j], wb[j], ri));
      const onScreen = r.x + r.w > -4 && r.x < w + 4;
      const inRow = last ? ri : sstep(0.78, 1, ri);
      const vis = ri > 0 && !last ? inRow : (onScreen ? Math.max(inRow, 1 - sstep(0.45, 0.95, Math.abs(i - c))) : 0) * (i === 0 ? sstep(0, 0.4, t) : 1);
      p.m.userData.set(r, win, 10 * s, vis);
      if (vis <= 0.001) return;
      C.save(); C.beginPath(); C.rect(r.x, r.y, r.w, r.h); C.clip();
      // our title, set over the picture at its place in the picture, typed letter by letter with a teal caret
      if (p.title) {
        const scale = r.w / win[2]; let fs = clamp(0.062 * scale, 24 * s, 72 * s);
        C.font = `600 ${fs}px ${FONT}`; let tw = C.measureText(p.title).width;
        if (tw > r.w * 0.9) { fs *= r.w * 0.9 / tw; fs = Math.max(fs, 24 * s); C.font = `600 ${fs}px ${FONT}`; tw = C.measureText(p.title).width; }
        const cx = r.x + (p.u - win[0]) / win[2] * r.w, by = r.y + (p.v - win[1]) / win[3] * r.h, x0 = cx - tw / 2;
        const n = clamp(Math.floor((t - T_TYPE[i]) / DT) + 1, 0, p.title.length), done = T_TYPE[i] + p.title.length * DT;
        C.textBaseline = 'alphabetic'; C.fillStyle = INK; C.globalAlpha = vis; C.shadowColor = 'rgba(5,10,18,0.8)'; C.shadowBlur = 14 * s;
        C.fillText(p.title.slice(0, n), x0, by); C.shadowBlur = 0;
        const caret = sstep(T_TYPE[i] - 0.3, T_TYPE[i], t) * (1 - sstep(done + 0.3, done + 0.5, t));
        if (caret > 0) { const xe = x0 + C.measureText(p.title.slice(0, n)).width; C.globalAlpha = vis * caret; C.fillStyle = TEAL; C.fillRect(xe + 3 * s, by - fs * 0.78, 3 * s, fs * 0.98); }
        const fsP = Math.round(lerp(label, small, ri));
        pill(C, W_CODE_T, Math.max(r.x + pad, Math.round(x0)), by + fs * 0.3 + 14 * s + fsP * 1.55, fsP, 'code', vis * sstep(done + 0.2, done + 0.55, t), r.w - 2 * pad);
      }
      // the one AI label of the tile, bottom left inside it
      const fsL = Math.round(lerp(label, small, ri));
      pill(C, p.label, r.x + pad, r.y + r.h - pad, fsL, 'ai', vis, r.w - 2 * pad);
      C.restore();
    });
  };

  const render = (time, w, h) => {
    let t = clamp(time, 0, meta.seconds);
    if (reduced) t = t < SPLIT ? 8.4 : 21.5;
    if (w !== W || h !== H) {
      W = w; H = h; renderer.setSize(w, h, false); cam.right = w; cam.top = h; cam.updateProjectionMatrix();
      for (const l of [ground, ink]) { l.c.width = w; l.c.height = h; l.t.dispose(); l.m.position.set(w / 2, h / 2, 0); l.m.scale.set(w, h, 1); }
      layout(w, h);
      const G = ground.ctx, gr = G.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#12263a'); gr.addColorStop(1, '#0b1420');
      G.fillStyle = gr; G.fillRect(0, 0, w, h); ground.t.needsUpdate = true;
    }
    const C = ink.ctx; C.setTransform(1, 0, 0, 1, 0, 0); C.clearRect(0, 0, w, h);
    if (t < SPLIT) spanMist(t, w, h); else spanPosters(t, w, h);
    ink.t.needsUpdate = true;
    renderer.clear(); renderer.render(scene, cam);
  };
  const dispose = () => { for (const x of trash) x.dispose(); renderer.dispose(); };
  return { render, dispose };
}
