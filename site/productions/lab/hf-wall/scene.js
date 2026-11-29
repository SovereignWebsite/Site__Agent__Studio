// The wall: beats 1, 8 and 9 of the Higgsfield showreel, as one 19 second component the film plays in three spans.
// [0,7] beat 1: a dark navy wall of twenty tiles, one for each thing we asked one AI service for, lights tile by tile in
// amber; where a request came back with a picture, the picture shows faintly inside its tile, labelled as made by AI.
// [7,12] beat 8: the camera settles on the Presenter tile; its light goes out, a closed door is drawn over it and the
// page says it was tested and not shown. [12,19] beat 9: back to the whole wall, and each tile takes its verdict from the
// ledger in turn (usable stays amber, not usable dims over a coral line, not run turns grey) while a counter adds them up.
// The last two seconds hold still. Every word is set here, never taken from a picture. Statuses follow ledger.json
// (higgsfield.c, 29 Nov 2026). A lab scene component (see ../harness.js for the contract). render(t) is a pure function
// of t. Apache-2.0.

export const meta = {
  id: 'hf-wall',
  title: 'Higgsfield: the wall, the closed door, the count',
  beat: 'Twenty requests to one AI service light up as a wall; the synthetic presenter stays behind a closed door; then each tile takes its verdict and the count adds up: 17 back, 11 usable, 237 credits.',
  seconds: 19,
  sources: [
    { title: 'Higgsfield ledger (higgsfield.c)', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' },
    { title: 'Capability map', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield-showreel/features.json' },
  ],
};

const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const INK = '#f4f1e8', AMBER_S = '#ffc857', CORAL_S = '#ff6b5e', TEAL_S = '#5fd0c5';
const HEADER = 'Batch 1, 29 November', DOOR_WORDS = 'Synthetic presenter: tested, not shown', TWICE = 'T1 and T4 made twice';
const LABEL_IMG = 'Image made by AI', LABEL_VID = 'Video made by AI';

// the twenty requests, in the order they light. v is the verdict in ledger.json: u usable, n not usable, i internal,
// r not run. 'Plate again' is SR-01 (judged not usable) and 'Infographic 2' is SR-16 (judged usable), as the ledger has
// them; that gives the ledger's own 11 usable, 5 not usable, 1 internal, 3 not run.
const TILES = [
  { name: 'Plate', v: 'u', pic: 'plate' }, { name: 'Storyboard', v: 'u' }, { name: 'Mist loop', v: 'u', pic: 'mist' },
  { name: 'Poster', v: 'u' }, { name: 'Plate again', v: 'n' }, { name: 'Infographic', v: 'u' },
  { name: 'Poster with title', v: 'u' }, { name: 'Icons', v: 'u', pic: 'icons' }, { name: 'Moving plate', v: 'n', pic: 'sr05' },
  { name: 'Loop', v: 'n', pic: 'sr06' }, { name: 'Camera move', v: 'r' }, { name: 'Stinger', v: 'n', pic: 'sr08' },
  { name: 'Presenter', v: 'i' }, { name: 'Sprite', v: 'u', pic: 'sprite' }, { name: '3D model', v: 'u', pic: 'lantern' },
  { name: 'Motion graphics', v: 'r' }, { name: 'Explainer', v: 'r' }, { name: 'Finishing', v: 'n' },
  { name: 'Our look', v: 'u', pic: 'look' }, { name: 'Infographic 2', v: 'u' },
];
const PRESENTER = 12, N = TILES.length, CREDITS = 237;
// timings (seconds)
const T_LIGHT0 = 0.55, T_LIGHT_STEP = 0.29;              // beat 1: tile i lights at T_LIGHT0 + i * step
const T_ZOOM = [7.0, 8.5], T_OFF = 7.9, T_DOOR = 8.6, T_WORDS = 9.7;  // beat 8
const T_BACK = [12.0, 13.3], T_SORT0 = 13.4, T_SORT_STEP = 0.14, SPARK = 0.5, T_COUNT = 13.2, T_TWICE = 16.45, T_STILL = 17.0; // beat 9

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;

// where everything sits, in design pixels. Landscape keeps words above y 619 (bottom 14%), portrait above 1024 (20%).
const LAY = {
  land: { DW: 1280, DH: 720, cols: 5, rows: 4, x0: 48, y0: 128, tw: 225.6, th: 110, gx: 14, gy: 12, r: 10,
    header: { x: 48, y: 62, size: 26, align: 'left' }, count: { x: 1232, y: 52, size: 38, align: 'right', sub: 26, subDy: 40 },
    door: { zoom: 2.5, sy: 300, wordsGap: 44, wordsSize: 36 }, name: 24, label: 24, pad: 10 },
  port: { DW: 720, DH: 1280, cols: 4, rows: 5, x0: 16, y0: 128, tw: 164.5, th: 136, gx: 10, gy: 10, r: 10,
    header: { x: 20, y: 76, size: 26, align: 'left' }, count: { x: 360, y: 900, size: 40, align: 'center', sub: 28, subDy: 50 },
    door: { zoom: 3.3, sy: 500, wordsGap: 56, wordsSize: 38 }, name: 24, label: 24, pad: 9 },
};

const TILE_VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
// one tile: a rounded recess in the wall that can light amber, hold a faint picture, flare when it lights, go grey,
// go dark, or carry a coral line under it. One quad, with a soft halo in its margin.
const TILE_FS = `precision highp float;
uniform sampler2D map; uniform vec4 rect; uniform vec2 size; uniform float margin, radius, lit, flare, pic, grey, dark, coral, dim, hasPic, fitH, keyW;
varying vec2 vUv;
float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main(){
  vec2 full = size + 2.0 * margin, p = (vUv - 0.5) * full, q = p / size + 0.5;
  float d = sdRound(p, size * 0.5, radius), inside = clamp(0.5 - d, 0.0, 1.0);
  // the recess: navy, darker at its edges (an inner shadow), a little lighter at the top
  float edgeIn = clamp(-d / 14.0, 0.0, 1.0);
  vec3 base = vec3(0.030, 0.058, 0.092) * (0.55 + 0.45 * edgeIn) + vec3(0.012, 0.02, 0.03) * q.y;
  // lit: a warm glow from the bottom edge up, as if lit from inside
  vec3 warm = mix(vec3(0.30, 0.19, 0.055), vec3(0.16, 0.10, 0.04), q.y) * (0.75 + 0.25 * edgeIn);
  vec3 col = mix(base, warm, lit * 0.9);
  // the picture, faint and warmed, faded towards the top (where the name sits) and the bottom (the label)
  vec2 tq = q; if (fitH > 0.5) { float a = size.x / size.y; tq.x = (q.x - 0.5) * a + 0.5; }
  vec3 tex = texture2D(map, rect.xy + clamp(tq, 0.0, 1.0) * rect.zw).rgb;
  float inPic = (fitH > 0.5) ? step(0.0, tq.x) * step(tq.x, 1.0) : 1.0;
  float fadeV = smoothstep(0.0, 0.28, q.y) * 0.6 + 0.4;
  float picA = pic * hasPic * inPic * fadeV * (0.22 + 0.36 * lit);
  float mx = max(tex.r, max(tex.g, tex.b)), mn = min(tex.r, min(tex.g, tex.b));
  picA *= 1.0 - keyW * smoothstep(0.55, 0.68, mn) * (1.0 - smoothstep(0.06, 0.14, mx - mn));
  col = mix(col, tex * mix(vec3(1.0), vec3(1.15, 0.98, 0.78), 0.4 * lit), picA);
  // grey: not run
  col = mix(col, vec3(0.13, 0.15, 0.18) + 0.03 * q.y, grey);
  col *= 1.0 - 0.72 * dark;
  col *= dim;
  // the flare as it lights: a bright wash that drains away
  col += vec3(1.0, 0.82, 0.45) * flare * 0.55 * (0.4 + 0.6 * (1.0 - q.y));
  // its rim: amber when lit, a cool line when dark, a grey one when not run
  float ring = clamp(1.0 - abs(d + 0.9) / 1.2, 0.0, 1.0);
  vec3 rimC = mix(vec3(0.20, 0.28, 0.36), vec3(1.0, 0.80, 0.40), lit);
  rimC = mix(rimC, vec3(0.42, 0.45, 0.50), grey);
  float rimA = mix(0.55, 0.95, lit) * dim + flare * 0.6;
  col = mix(col, rimC, ring * clamp(rimA, 0.0, 1.0));
  // the coral line under a tile that came back unusable
  float ux = p.x + size.x * 0.5 - 12.0, uy = p.y + size.y * 0.5 - 8.0;
  float line = step(0.001, coral) * step(0.0, ux) * step(ux, (size.x - 24.0) * coral) * exp(-uy * uy / 2.2);
  col = mix(col, vec3(1.0, 0.42, 0.37), clamp(line, 0.0, 1.0) * inside);
  // halo in the margin: warm when lit, white-hot in the flare
  float h = exp(-max(d, 0.0) / 16.0) * (1.0 - smoothstep(margin * 0.55, margin, d));
  vec3 haloC = mix(vec3(1.0, 0.70, 0.30), vec3(1.0, 0.92, 0.75), clamp(flare, 0.0, 1.0));
  float ha = h * (lit * 0.30 * dim + flare * 0.9) * (1.0 - inside);
  float a = max(inside, ha);
  gl_FragColor = vec4(mix(haloC, col, inside / max(a, 1e-4)), a);
}`;

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(0, 1280, 0, -720, -10, 10);
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  const asset = (f) => new URL(`../hf-assets/${f}`, import.meta.url).href;

  // the pictures: every one loaded here, before the first frame
  const loader = new THREE.TextureLoader();
  const loadTex = (f) => loader.loadAsync(asset(f)).then((t) => { t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; return keep(t); });
  const loadSvg = async (f) => {
    const img = new Image(); img.src = asset(f); await img.decode();
    const cv = document.createElement('canvas'); cv.width = 1344; cv.height = 768; cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
    const t = keep(new THREE.CanvasTexture(cv)); t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; return t;
  };
  const [plate, mist, icons, sr05, sr06, sr08, sprite, lantern, look] = await Promise.all([
    loadTex('t1-2-plate.webp'), loadTex('t3-mist-sheet-6x4.webp'), loadSvg('sr04-icons.svg'), loadTex('sr05-frame.webp'),
    loadTex('sr06-frame.webp'), loadTex('sr08-frame.webp'), loadTex('sr10-lantern-sprite-16x1.webp'), loadTex('sr10-lantern-source.webp'), loadTex('sr15-our-look.webp')]);
  // kind: the label it carries; aspect of one frame; sheet: [cols, rows, frames, frame at t]; fitH: fit by height (square pictures)
  const PICS = {
    plate: { tex: plate, label: LABEL_IMG, aspect: 16 / 9 },
    mist: { tex: mist, label: LABEL_IMG, aspect: 16 / 9, sheet: [6, 4, 24, (t) => Math.floor(((t % 5.2) / 5.2) * 24)] },
    icons: { tex: icons, label: LABEL_IMG, aspect: 2688 / 1536 },
    sr05: { tex: sr05, label: LABEL_VID, aspect: 16 / 9 }, sr06: { tex: sr06, label: LABEL_VID, aspect: 16 / 9 }, sr08: { tex: sr08, label: LABEL_VID, aspect: 16 / 9 },
    sprite: { tex: sprite, label: LABEL_IMG, aspect: 1, fitH: true, sheet: [16, 1, 16, (t) => Math.floor(t * 10) % 16] },
    lantern: { tex: lantern, label: LABEL_IMG, aspect: 1, fitH: true },
    look: { tex: look, label: LABEL_IMG, aspect: 1280 / 723 },
  };
  const blank = keep(new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1)); blank.needsUpdate = true;

  // the wall behind the tiles: navy, faint panel seams, a pool of amber light that follows the newest lit tile,
  // a vignette and a little grain
  const quad = keep(new THREE.PlaneGeometry(2, 2)), unit = keep(new THREE.PlaneGeometry(1, 1));
  const bgU = { uView: { value: new THREE.Vector4() }, uRes: { value: new THREE.Vector2() }, uLight: { value: new THREE.Vector4() }, uWarm: { value: 0 }, uFade: { value: 0 }, uSeam: { value: new THREE.Vector4() } };
  const bg = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; uniform vec4 uView, uLight, uSeam; uniform vec2 uRes; uniform float uWarm, uFade;
      void main(){
        // design coordinates of this pixel: uView = (centre x, centre y, canvas px per design px, unused)
        vec2 f = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y), p = uView.xy + (f - uRes * 0.5) / uView.z, uv = f / uRes;
        vec3 col = mix(vec3(0.043, 0.078, 0.125), vec3(0.071, 0.149, 0.227), 0.55 * exp(-pow((uv.y - 0.45) / 0.5, 2.0)));
        // panel seams of the wall, between the tiles: uSeam = (x0, y0, pitch x, pitch y)
        vec2 s = mod(p - uSeam.xy + uSeam.zw * 0.5, uSeam.zw) - uSeam.zw * 0.5;
        float seam = max(exp(-s.x * s.x / 1.5), exp(-s.y * s.y / 1.5));
        col += vec3(0.018, 0.03, 0.042) * seam;
        // the light pool
        float g = length((p - uLight.xy) / vec2(1.0, 0.8)) / max(uLight.z, 1.0);
        col += vec3(0.16, 0.10, 0.035) * exp(-g * g * 1.6) * uLight.w + vec3(0.03, 0.022, 0.01) * uWarm;
        // a raking light from the top of the wall
        col += vec3(0.035, 0.05, 0.06) * (1.0 - smoothstep(0.0, 0.7, uv.y)) * 0.6;
        vec2 c = (uv - 0.5) * uRes / max(uRes.x, uRes.y) * 1.5;
        col *= 1.0 - 0.45 * smoothstep(0.3, 0.9, length(c));
        col *= uFade;
        col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 2.5 / 255.0;
        gl_FragColor = vec4(col, 1.0); }` })));
  bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);

  // the twenty tiles
  const MARGIN = 34;
  const tiles = TILES.map((d, i) => {
    const P = d.pic ? PICS[d.pic] : null;
    const u = { map: { value: P ? P.tex : blank }, rect: { value: new THREE.Vector4(0, 0, 1, 1) }, size: { value: new THREE.Vector2(1, 1) }, margin: { value: MARGIN },
      radius: { value: 10 }, lit: { value: 0 }, flare: { value: 0 }, pic: { value: 0 }, grey: { value: 0 }, dark: { value: 0 }, coral: { value: 0 }, dim: { value: 1 },
      hasPic: { value: P ? 1 : 0 }, fitH: { value: P && P.fitH ? 1 : 0 }, keyW: { value: P && P.fitH ? 1 : 0 } };
    const m = new THREE.Mesh(unit, keep(new THREE.ShaderMaterial({ uniforms: u, vertexShader: TILE_VS, fragmentShader: TILE_FS, transparent: true, depthTest: false, depthWrite: false })));
    m.frustumCulled = false; m.renderOrder = i === PRESENTER ? 2 : 1; scene.add(m);
    return { d, P, m, u };
  });

  // the words: one canvas laid over the picture, redrawn each frame
  const hudCv = document.createElement('canvas'), hud = hudCv.getContext('2d'), hudTex = keep(new THREE.CanvasTexture(hudCv));
  hudTex.minFilter = THREE.LinearFilter; hudTex.generateMipmaps = false; hudTex.premultiplyAlpha = true;
  const hudMesh = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: hudTex } },
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: 'varying vec2 v; void main(){ v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 v; void main(){ gl_FragColor = texture2D(map, v); }' })));
  hudMesh.frustumCulled = false; hudMesh.renderOrder = 20; scene.add(hudMesh);

  let W = 0, H = 0, lay = null, K = 1, cells = [];
  const cellOf = (i) => { const c = i % lay.cols, r = Math.floor(i / lay.cols); return { x: lay.x0 + c * (lay.tw + lay.gx), y: lay.y0 + r * (lay.th + lay.gy), w: lay.tw, h: lay.th }; };

  // time stamps of each tile's moments
  const tLight = (i) => T_LIGHT0 + i * T_LIGHT_STEP;
  const tSort = (i) => T_SORT0 + i * T_SORT_STEP;

  // the camera: whole wall, or settled on the presenter tile (beat 8), in design pixels
  function cam(t) {
    const whole = { x: lay.DW / 2, y: lay.DH / 2, z: 1 };
    const c = cells[PRESENTER], z = lay.door.zoom;
    // put the tile's centre at screen y = sy (design px), screen x = centre
    const door = { x: c.x + c.w / 2, y: c.y + c.h / 2 - (lay.door.sy - lay.DH / 2) / z, z };
    const kin = sstep((t - T_ZOOM[0]) / (T_ZOOM[1] - T_ZOOM[0])), kout = sstep((t - T_BACK[0]) / (T_BACK[1] - T_BACK[0]));
    const k = kin * (1 - kout);
    // zoom in log space so the move feels even
    const zz = Math.exp(lerp(0, Math.log(z), k));
    const kk = (zz - 1) / (z - 1);
    return { x: lerp(whole.x, door.x, kk), y: lerp(whole.y, door.y, kk), z: zz, k };
  }

  // a tile's state at time t
  function state(i, t) {
    const d = TILES[i], tl = tLight(i), ts = tSort(i);
    const on = sstep((t - tl) / 0.18), flare = t >= tl ? Math.exp(-(t - tl) * 4.5) * on : 0;
    const s = { lit: on, flare, pic: sstep((t - tl - 0.12) / 0.5), grey: 0, dark: 0, coral: 0, dim: 1, nameA: sstep((t - tl - 0.06) / 0.25), doorA: 0, sorted: 0 };
    // beat 8: the presenter's light goes out; the rest of the wall falls back while the camera is close
    const cz = cam(t).k;
    s.dim = 1 - 0.62 * cz;
    if (i === PRESENTER) { const off = sstep((t - T_OFF) / 0.6); s.lit *= 1 - off; s.dark = off; s.dim = 1; s.doorA = sstep((t - T_DOOR) / 0.4); }
    // beat 9: the verdicts, tile by tile
    const k = sstep((t - ts) / 0.32); s.sorted = t >= ts ? 1 : 0;
    if (k > 0) {
      if (d.v === 'u') { s.flare = Math.max(s.flare, Math.exp(-(t - ts) * 5) * 0.55); }
      else if (d.v === 'n') { s.lit = lerp(s.lit, 0.08, k); s.dim *= lerp(1, 0.7, k); s.pic *= lerp(1, 0.6, k); s.coral = sstep((t - ts - 0.05) / 0.4); }
      else if (d.v === 'r') { s.lit = lerp(s.lit, 0, k); s.grey = k; s.pic *= 1 - k; }
    }
    if (i === PRESENTER) s.doorA *= 1 - 0.45 * sstep((t - T_BACK[0]) / 1.0);
    return s;
  }

  // words that fit a width: one line if it fits, otherwise two lines split at a space
  function fitLines(ctx, txt, size, weight, maxW) {
    ctx.font = `${weight} ${size}px ${FONT}`;
    if (ctx.measureText(txt).width <= maxW) return [txt];
    const words = txt.split(' '); let best = null;
    for (let j = 1; j < words.length; j++) {
      const a = words.slice(0, j).join(' '), b = words.slice(j).join(' '), w = Math.max(ctx.measureText(a).width, ctx.measureText(b).width);
      if (!best || w < best.w) best = { w, lines: [a, b] };
    }
    // never leave a short token (a number) alone on a line: set the words a touch smaller instead, never below 21 px
    if (best && Math.min(best.lines[0].length, best.lines[1].length) <= 2) {
      const w = ctx.measureText(txt).width, s2 = Math.max(21, size * maxW / w);
      ctx.font = `${weight} ${s2}px ${FONT}`; if (ctx.measureText(txt).width <= maxW) return [txt];
      ctx.font = `${weight} ${size}px ${FONT}`;
    }
    return best ? best.lines : [txt];
  }

  function drawWords(t, C) {
    const ctx = hud; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
    // design to canvas: centre the camera
    const S = K * C.z, tx = W / 2 - C.x * S, ty = H / 2 - C.y * S;
    ctx.setTransform(S, 0, 0, S, tx, ty); ctx.textBaseline = 'alphabetic';
    const screenSize = (px) => px / C.z; // a size that stays px on screen (in design units) whatever the zoom
    const fade = sstep(t / 0.5);
    // the header, fixed to the screen, not the wall
    ctx.save(); ctx.setTransform(K, 0, 0, K, (W - lay.DW * K) / 2, (H - lay.DH * K) / 2);
    const hd = lay.header, hA = sstep((t - 0.25) / 0.5) * (1 - cam(t).k);
    ctx.globalAlpha = hA; ctx.font = `600 ${hd.size}px ${FONT}`; ctx.fillStyle = INK; ctx.textAlign = hd.align; ctx.fillText(HEADER, hd.x, hd.y);
    ctx.restore();

    // each tile's name and label, set on the tile (they move with the camera)
    for (let i = 0; i < N; i++) {
      const c = cells[i], s = state(i, t), d = TILES[i]; if (s.nameA <= 0.01) continue;
      const pad = lay.pad, ns = lay.name, room = c.w - pad * 2;
      const lines = fitLines(ctx, d.name, ns, 700, room);
      const away = i === PRESENTER ? 1 : 1 - 0.92 * C.k;
      let a = s.nameA * fade * clamp(s.dim * 1.1, 0, 1) * away;
      const nameCol = s.grey > 0.5 ? 'rgba(244,241,232,0.62)' : INK;
      ctx.globalAlpha = a; ctx.fillStyle = nameCol; ctx.textAlign = 'left';
      ctx.shadowColor = 'rgba(8,14,22,0.95)'; ctx.shadowBlur = 6;
      lines.forEach((ln, j) => ctx.fillText(ln, c.x + pad, c.y + pad + ns * 0.8 + j * ns * 1.1));
      // the label on a generated picture, while the picture shows
      const P = tiles[i].P;
      if (P && s.pic > 0.05 && s.grey < 0.5) {
        ctx.letterSpacing = '-0.25px'; const ls = lay.label, ll = fitLines(ctx, P.label, ls, 500, room);
        ctx.globalAlpha = s.pic * fade * 0.92 * Math.max(away, 0.35); // the label stays readable even on a dimmed tile ctx.fillStyle = INK;
        ll.forEach((ln, j) => ctx.fillText(ln, c.x + pad, c.y + c.h - pad - 2 - (ll.length - 1 - j) * ls * 1.08)); ctx.letterSpacing = '0px';
      }
      ctx.shadowBlur = 0;
      // the presenter's closed door
      if (i === PRESENTER && s.doorA > 0) drawDoor(ctx, c, t, s.doorA);
    }
    ctx.globalAlpha = 1;

    // beat 8: the page's words under the door tile, fixed to the screen
    const wa = sstep((t - T_WORDS) / 0.5) * (1 - sstep((t - T_BACK[0]) / 0.5));
    if (wa > 0) {
      ctx.save(); ctx.setTransform(K, 0, 0, K, (W - lay.DW * K) / 2, (H - lay.DH * K) / 2);
      const c = cells[PRESENTER], dz = lay.door, y0 = dz.sy + (c.h * dz.zoom) / 2 + dz.wordsGap;
      const lines = fitLines(ctx, DOOR_WORDS, dz.wordsSize, 600, lay.DW - 64);
      ctx.globalAlpha = wa; ctx.textAlign = 'center'; ctx.fillStyle = INK; ctx.shadowColor = 'rgba(8,14,22,0.95)'; ctx.shadowBlur = 8;
      lines.forEach((ln, j) => {
        const y = y0 + j * dz.wordsSize * 1.2 + (1 - wa) * 10;
        const [head, rest] = ln.includes(':') ? [ln.slice(0, ln.indexOf(':') + 1), ln.slice(ln.indexOf(':') + 1)] : ['', ln];
        if (head) { const wh = ctx.measureText(head).width, wr = ctx.measureText(rest).width, x0 = lay.DW / 2 - (wh + wr) / 2;
          ctx.textAlign = 'left'; ctx.fillStyle = TEAL_S; ctx.fillText(head, x0, y); ctx.fillStyle = INK; ctx.fillText(rest, x0 + wh, y); ctx.textAlign = 'center'; }
        else ctx.fillText(ln, lay.DW / 2, y);
      });
      ctx.restore();
    }

    // beat 9: the counter. Each tile that came back sends a spark to it as its verdict lands (amber to "usable", ink
    // to "back"), and the number goes up when the spark arrives; the credits roll up over the same sweep.
    const ca = sstep((t - T_COUNT) / 0.4);
    if (ca > 0) {
      let back = 0, usable = 0;
      for (let i = 0; i < N; i++) if (t >= tSort(i) + SPARK) { if (TILES[i].v !== 'r') back++; if (TILES[i].v === 'u') usable++; }
      const cr = Math.round(CREDITS * sstep((t - T_SORT0 - SPARK * 0.5) / (tSort(N - 1) - T_SORT0 + SPARK * 0.5)));
      ctx.save(); ctx.setTransform(K, 0, 0, K, (W - lay.DW * K) / 2, (H - lay.DH * K) / 2);
      const cc = lay.count; ctx.font = `700 ${cc.size}px ${FONT}`; ctx.textAlign = 'left';
      // each number sits right-aligned in the room its final value needs, so the line never shuffles
      const segs = [[back, '17', ' back', INK], [usable, '11', ' usable', AMBER_S], [cr, String(CREDITS), ' credits', INK]];
      const mw = (x) => ctx.measureText(x).width, comma = ', ';
      const finalW = segs.reduce((a, g) => a + mw(g[1]) + mw(g[2]), 0) + 2 * mw(comma);
      let x = cc.align === 'right' ? cc.x - finalW : cc.align === 'center' ? cc.x - finalW / 2 : cc.x;
      const target = [];
      ctx.globalAlpha = ca; ctx.shadowColor = 'rgba(8,14,22,0.95)'; ctx.shadowBlur = 8;
      segs.forEach(([v, fin, suf, col], j) => {
        const nw = mw(fin); ctx.fillStyle = col; ctx.textAlign = 'right'; ctx.fillText(String(v), x + nw, cc.y); ctx.textAlign = 'left';
        target.push([x + nw * 0.5, cc.y - cc.size * 0.35]);
        ctx.fillText(suf, x + nw, cc.y); x += nw + mw(suf);
        if (j < 2) { ctx.fillStyle = INK; ctx.fillText(comma, x, cc.y); x += mw(comma); }
      });
      const sa = sstep((t - T_TWICE) / 0.45);
      if (sa > 0) { ctx.globalAlpha = sa; ctx.font = `500 ${cc.sub}px ${FONT}`; ctx.fillStyle = 'rgba(244,241,232,0.85)'; ctx.textAlign = cc.align;
        ctx.fillText(TWICE, cc.x, cc.y + cc.subDy); }
      // the sparks
      ctx.shadowBlur = 0;
      for (let i = 0; i < N; i++) {
        const v = TILES[i].v; if (v === 'r') continue; const u = (t - tSort(i)) / SPARK; if (u <= 0 || u >= 1.15) continue;
        const c = cells[i], a = [c.x + c.w / 2, c.y + c.h / 2], b = target[v === 'u' ? 1 : 0];
        const m = [(a[0] + b[0]) / 2 + (b[1] - a[1]) * 0.3, (a[1] + b[1]) / 2 - (b[0] - a[0]) * 0.3];
        const at = (k) => { const w = 1 - k; return [w * w * a[0] + 2 * w * k * m[0] + k * k * b[0], w * w * a[1] + 2 * w * k * m[1] + k * k * b[1]]; };
        const colr = v === 'u' ? '255,200,87' : '244,241,232', fadeOut = 1 - sstep((u - 1) / 0.15);
        for (let j = 0; j < 9; j++) {
          const k = clamp(u - j * 0.035), e = k * k * (3 - 2 * k), p = at(e), r = (j === 0 ? 4.2 : 3.4 - j * 0.3);
          ctx.globalAlpha = ca * fadeOut * (j === 0 ? 1 : 0.55 * (1 - j / 9)); ctx.fillStyle = `rgba(${colr},1)`;
          if (j === 0) { ctx.shadowColor = `rgba(${colr},0.9)`; ctx.shadowBlur = 12; } else ctx.shadowBlur = 0;
          ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(0.8, r), 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    }
    ctx.globalAlpha = 1; hudTex.needsUpdate = true;
  }

  // a closed door, drawn in code over the dark presenter tile: frame, door, handle, and a thin line of light under it
  function drawDoor(ctx, c, t, a) {
    const cx = c.x + c.w / 2, dw = Math.min(c.w * 0.26, c.h * 0.38), dh = c.h * 0.58, by = c.y + c.h * 0.93, x0 = cx - dw / 2, y0 = by - dh;
    const k = sstep((t - T_DOOR) / 1.1), lw = 1.6;
    ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // the outline draws itself: up the left side, across the top, down the right
    const per = dh * 2 + dw; let left = per * k;
    ctx.strokeStyle = 'rgba(244,241,232,0.9)'; ctx.lineWidth = lw; ctx.shadowColor = 'rgba(95,208,197,0.6)'; ctx.shadowBlur = 4;
    ctx.beginPath(); ctx.moveTo(x0, by);
    const step = (x, y, len) => { const u = Math.min(1, left / len); left -= len; return u; };
    let u = step(0, 0, dh); ctx.lineTo(x0, by - dh * u);
    if (u >= 1) { u = step(0, 0, dw); ctx.lineTo(x0 + dw * u, y0); if (u >= 1) { u = step(0, 0, dh); ctx.lineTo(x0 + dw, y0 + dh * u); } }
    ctx.stroke();
    // the panels and the handle, once the frame is closed
    const k2 = sstep((t - T_DOOR - 1.0) / 0.5);
    if (k2 > 0) {
      ctx.globalAlpha = a * k2 * 0.55; ctx.lineWidth = 1;
      const ins = dw * 0.16; ctx.strokeRect(x0 + ins, y0 + ins, dw - ins * 2, dh * 0.38 - ins); ctx.strokeRect(x0 + ins, y0 + dh * 0.46, dw - ins * 2, dh * 0.54 - ins * 1.2);
      ctx.globalAlpha = a * k2; ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x0 + dw * 0.8, y0 + dh * 0.55, Math.max(1.2, dw * 0.035), 0, Math.PI * 2); ctx.fill();
    }
    // the threshold: a sliver of warm light under the door, as if something is still on in there
    const k3 = sstep((t - T_DOOR - 1.3) / 0.8);
    if (k3 > 0) {
      ctx.globalAlpha = a * k3; ctx.shadowColor = 'rgba(255,200,87,0.9)'; ctx.shadowBlur = 6; ctx.strokeStyle = AMBER_S; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(x0 + 1.5, by + 0.4); ctx.lineTo(x0 + dw - 1.5, by + 0.4); ctx.stroke();
      const g = ctx.createRadialGradient(cx, by, 0, cx, by, dw * 0.9); g.addColorStop(0, 'rgba(255,200,87,0.22)'); g.addColorStop(1, 'rgba(255,200,87,0)');
      ctx.shadowBlur = 0; ctx.fillStyle = g; ctx.fillRect(cx - dw, by, dw * 2, c.y + c.h - by);
    }
    ctx.restore();
  }

  function render(time, w, h) {
    if (w !== W || h !== H) {
      W = w; H = h; lay = h > w ? LAY.port : LAY.land; renderer.setSize(w, h, false); hudCv.width = w; hudCv.height = h;
      K = Math.min(w / lay.DW, h / lay.DH); cells = TILES.map((_, i) => cellOf(i));
      bgU.uRes.value.set(w, h); bgU.uSeam.value.set(lay.x0 - lay.gx / 2, lay.y0 - lay.gy / 2, lay.tw + lay.gx, lay.th + lay.gy);
      tiles.forEach((tl, i) => { const c = cells[i]; tl.m.position.set(c.x + c.w / 2, -(c.y + c.h / 2), 0); tl.m.scale.set(c.w + MARGIN * 2, c.h + MARGIN * 2, 1);
        tl.u.size.value.set(c.w, c.h); tl.u.radius.value = lay.r; });
    }
    const t = reduced ? 18.5 : clamp(time, 0, meta.seconds);
    const ta = Math.min(t, T_STILL); // the clock for loops and breathing: it stops for the last two seconds
    const C = cam(t), S = K * C.z;
    camera.left = C.x - W / 2 / S; camera.right = C.x + W / 2 / S; camera.top = -C.y + H / 2 / S; camera.bottom = -C.y - H / 2 / S; camera.updateProjectionMatrix();
    bgU.uView.value.set(C.x, C.y, S, 0);
    bgU.uFade.value = 0.35 + 0.65 * sstep(t / 0.5);

    // the light pool follows the newest lit tile in beat 1, sits on the door in beat 8, spreads over the wall in beat 9
    let li = clamp(Math.floor((t - T_LIGHT0) / T_LIGHT_STEP), 0, N - 1), lf = clamp((t - tLight(li)) / T_LIGHT_STEP, 0, 1);
    const a0 = cells[li], a1 = cells[Math.min(N - 1, li + 1)], ke = t < tLight(N - 1) ? sstep(lf) : 0;
    let lx = lerp(a0.x + a0.w / 2, a1.x + a1.w / 2, ke * 0.35), ly = lerp(a0.y + a0.h / 2, a1.y + a1.h / 2, ke * 0.35);
    const settle = sstep((t - tLight(N - 1)) / 0.9), wallC = [lay.DW / 2, lay.y0 + (lay.rows * (lay.th + lay.gy)) / 2];
    lx = lerp(lx, wallC[0], settle); ly = lerp(ly, wallC[1], settle);
    const pc = cells[PRESENTER], kd = C.k; lx = lerp(lx, pc.x + pc.w / 2, kd); ly = lerp(ly, pc.y + pc.h, kd);
    const lr = lerp(lerp(260, lay.DW * 0.55, settle), pc.w * 0.8, kd), breathe = 0.9 + 0.1 * Math.sin(ta * 1.3);
    bgU.uLight.value.set(lx, ly, lr, (t > T_LIGHT0 ? 1 : 0) * breathe * lerp(1, 0.55, kd));
    bgU.uWarm.value = settle * (1 - kd);

    tiles.forEach((tl, i) => {
      const s = state(i, t), u = tl.u;
      u.lit.value = s.lit; u.flare.value = s.flare; u.pic.value = s.pic; u.grey.value = s.grey; u.dark.value = s.dark; u.coral.value = s.coral; u.dim.value = s.dim;
      const P = tl.P; if (!P) return;
      // crop the picture (or its sprite frame) to fill the tile, keeping its shape
      let ox = 0, oy = 0, sx = 1, sy = 1;
      if (P.sheet) { const [cols, rows, , at] = P.sheet, f = at(ta), cc = f % cols, rr = Math.floor(f / cols); sx = 1 / cols; sy = 1 / rows; ox = cc * sx; oy = 1 - (rr + 1) * sy; }
      if (!P.fitH) { const ta2 = tl.d && cells[i].w / cells[i].h, pa = P.aspect;
        if (pa > ta2) { const f = ta2 / pa; ox += sx * (1 - f) / 2; sx *= f; } else { const f = pa / ta2; oy += sy * (1 - f) / 2; sy *= f; } }
      u.rect.value.set(ox, oy, sx, sy);
    });
    drawWords(t, C);
    renderer.render(scene, camera);
  }
  function dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
