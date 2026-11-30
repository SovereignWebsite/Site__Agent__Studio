// PrompTugal.news ident C, "The tiles": 3 seconds. v0.3.
// A wall of tiles in the spirit of Portuguese azulejos, with our own geometric motif (quarter rings that join into
// circles across the joints, an eight-point star, half-discs at the edges): not a copy of any real tile design.
// [0] the cover: a whole teal tile field, the motif in navy, the tiles at Lisbon's place (left of centre) starting to turn.
// [0,1.55] the wave: a diagonal front about a fifth of the screen wide travels out from Lisbon; each tile flips once,
// smoothly, to amber or deep navy. A teal backing means a turning tile never shows black.
// [1.2,1.95] the settle (no second flip): closing in from the edges, the inner tiles snap one by one to their piece of
// the navy card with the wordmark, each with a small tap back. HIT at 1.95 s: the last tiles, in the centre, snap in;
// one soft warm flash. [1.95,3.0] the joints close, a slow sheen, an amber rule draws under ".news", "The latest from
// Portugal" rises in, a slow push. From 2.0 s the border (in portrait, bands at the top and bottom) settles to teal at
// about 60 %, amber kept only near ".news": landscape, the right-hand border tiles by the rule; portrait, a short run
// of tiles right under ".news" (the strap sits below it).
// Flashing (WCAG 2.3.1): every tile changes at most twice in 3 s (teal to amber or navy, then to the card); the wave
// is a travelling band, never the whole screen at once.
// Uses Inter and the channel's colours from ../newsreel-desk/scene.js. A lab scene component (see ../harness.js).
// render(t) is a pure function of t (each tile's timing comes from a fixed hash of its position). Apache-2.0.

import { LAYER, loadInter } from '../newsreel-desk/scene.js';

export const HIT = 1.95;   // seconds: the instant the wordmark resolves (for the music)
export const meta = {
  id: 'newsreel-ident-c',
  title: 'PrompTugal.news ident C: the tiles',
  beat: 'A wall of azulejo-style tiles, in our own geometric pattern, flips from navy to amber and teal in one wave out from Lisbon, then settles into the PrompTugal.news wordmark inside a tiled border.',
  seconds: 3,
  hit: HIT,
  sources: [],
};

const { NAVY, INK, AMBER, SOFT, FONT } = LAYER;
const LABEL = 'synthetic, made by code';
const LINE = 'The latest from Portugal';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const prog = (t, a, b) => clamp((t - a) / (b - a));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const lerp = (a, b, k) => a + (b - a) * k;
const T_GROUT = [HIT, HIT + 0.4], T_LINE = [2.2, 2.6];

export async function create({ canvas, THREE, reduced }) {
  await loadInter();
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor('#04080d', 1);
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 16 / 9, 10, 10000);

  // the wordmark plate the tiles show on their third face: drawn per orientation, once
  const wmCv = document.createElement('canvas'), wg = wmCv.getContext('2d');
  const wmTex = keep(new THREE.CanvasTexture(wmCv));   // sampled raw: the shader works in sRGB values throughout wmTex.minFilter = THREE.LinearFilter; wmTex.generateMipmaps = false;
  const font = (s, w) => `${w} ${s}px ${FONT}`;
  const tw = (g, s, size, w, sp = 0) => { g.font = font(size, w); g.letterSpacing = sp + 'px'; const v = g.measureText(s).width; g.letterSpacing = '0px'; return v; };
  const txt = (g, s, x, y, size, w, col, align = 'left', sp = 0) => { g.font = font(size, w); g.fillStyle = col; g.textAlign = align; g.letterSpacing = sp + 'px'; g.fillText(s, x, y); g.letterSpacing = '0px'; };
  const markBox = (W, H) => {
    const port = H > W, mS = Math.min(port ? 84 : 108, (W * (port ? 0.86 : 0.72)) / (tw(wg, 'PrompTugal.news', 100, 800, -2) / 100)), sp = -mS * 0.02;
    const w1 = tw(wg, 'PrompTugal', mS, 800, sp), mW = w1 + tw(wg, '.news', mS, 800, sp);
    return { mS, sp, w1, mW, mx: W / 2 - mW / 2, my: H / 2 + mS * 0.3 };
  };
  let wmKey = '';
  function drawPlate(W, H) {
    if (wmKey === `${W}x${H}`) return; wmKey = `${W}x${H}`; wmCv.width = W; wmCv.height = H;
    const gr = wg.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, Math.max(W, H) * 0.6); gr.addColorStop(0, '#163049'); gr.addColorStop(1, NAVY);
    wg.fillStyle = gr; wg.fillRect(0, 0, W, H);
    const b = markBox(W, H); wg.textBaseline = 'alphabetic';
    txt(wg, 'PrompTugal', b.mx, b.my, b.mS, 800, INK, 'left', b.sp); txt(wg, '.news', b.mx + b.w1, b.my, b.mS, 800, AMBER, 'left', b.sp);
    wmTex.needsUpdate = true;
  }

  // the tiles: one instanced quad; every tile's turn is worked out in the vertex shader from uT and its cell
  const MAXC = 16, MAXR = 16, cells = new Float32Array(MAXC * MAXR * 2), rnd = new Float32Array(MAXC * MAXR);
  for (let r = 0; r < MAXR; r++) for (let c = 0; c < MAXC; c++) { const i = r * MAXC + c; cells[i * 2] = c; cells[i * 2 + 1] = r; const h = Math.sin(c * 127.1 + r * 311.7) * 43758.5453; rnd[i] = h - Math.floor(h); }
  const geo = keep(new THREE.InstancedBufferGeometry()); const base = keep(new THREE.PlaneGeometry(1, 1, 1, 1));
  geo.index = base.index; geo.setAttribute('position', base.getAttribute('position')); geo.setAttribute('uv', base.getAttribute('uv'));
  geo.setAttribute('aCell', new THREE.InstancedBufferAttribute(cells, 2)); geo.setAttribute('aRnd', new THREE.InstancedBufferAttribute(rnd, 1));
  const U = { uT: { value: 0 }, uGrid: { value: new THREE.Vector2(16, 9) }, uTile: { value: 80 }, uGap: { value: 4 }, uRes: { value: new THREE.Vector2(1280, 720) }, uWM: { value: wmTex }, uSheen: { value: -1 }, uPort: { value: 0 }, uAcc: { value: new THREE.Vector2() }, uAccR: { value: 0 }, uRun: { value: new THREE.Vector4() } };
  // our motif in p (-1..1): quarter rings at the corners (whole circles across four tiles), a star, edge half-discs
  const MOTIF = `float aa(float d, float w){ return 1.0 - smoothstep(-w, w, d); }
      float motif(vec2 p, float w){
        vec2 a = abs(p);
        float ring = aa(abs(length(a - 1.0) - 0.52) - 0.05, w);
        float ring2 = aa(abs(length(a - 1.0) - 0.30) - 0.022, w);
        float star = aa(min(max(a.x, a.y), (a.x + a.y) * 0.7071) - 0.30, w);
        float hole = aa(length(p) - 0.11, w);
        float starRim = aa(abs(min(max(a.x, a.y), (a.x + a.y) * 0.7071) - 0.40) - 0.02, w);
        float mid = aa(min(min(length(p - vec2(1.0, 0.0)), length(p + vec2(1.0, 0.0))), min(length(p - vec2(0.0, 1.0)), length(p + vec2(0.0, 1.0)))) - 0.17, w);
        return clamp(ring + ring2 * 0.8 + star * (1.0 - hole) + starRim + mid, 0.0, 1.0);
      }
      vec3 tealFace(vec2 p, float m, float k){ vec3 b = vec3(0.373, 0.816, 0.773) * k; return mix(b, vec3(0.043, 0.078, 0.125), m * 0.85) * (0.92 + 0.1 * (1.0 - length(p) * 0.4)); }`;
  // the backing: the teal wall itself, drawn flat in screen space behind the tiles, so a tile that turns or lifts
  // only ever uncovers the teal tile it was (never black)
  const back = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.9999, 1.0); }',
    fragmentShader: `uniform vec2 uRes; uniform float uTile; uniform float uGap;
      ${MOTIF}
      void main(){
        vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y), cell = px / uTile, f = fract(cell);
        vec2 p = f * 2.0 - 1.0; float w = 2.5 / uTile;
        vec3 c = tealFace(p, motif(p, w), 0.9);
        float gl = uGap / uTile; float grout = step(1.0 - gl * 0.5, max(abs(p.x), abs(p.y)) * 0.5 + 0.5);
        gl_FragColor = vec4(mix(c * 0.92, vec3(0.03, 0.055, 0.085), grout), 1.0);
      }` })));
  back.frustumCulled = false; back.renderOrder = -1; scene.add(back);
  const mat = keep(new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide,
    vertexShader: `uniform float uT; uniform vec2 uGrid; uniform float uTile; uniform float uGap; uniform vec2 uRes; uniform float uPort; uniform vec2 uAcc; uniform float uAccR; uniform vec4 uRun;
      attribute vec2 aCell; attribute float aRnd;
      varying vec2 vUv; varying vec2 vScr; varying float vAng; varying float vRnd; varying float vHide; varying float vK2; varying float vBorder; varying float vAcc; varying float vRun;
      #define PI 3.14159265
      float ss(float x){ x = clamp(x, 0.0, 1.0); return x * x * (3.0 - 2.0 * x); }
      void main(){
        vHide = step(uGrid.x, aCell.x) + step(uGrid.y, aCell.y);
        vec2 g = (aCell + 0.5) / uGrid;                       // 0..1 across the wall, y down
        // the one flip: a travelling diagonal front, about a fifth of the screen wide, out from Lisbon's place on the
        // field (left of centre); each tile turns once, smoothly, no overshoot. Behind Lisbon a second front runs back.
        vec2 o = vec2(0.22, 0.6), asp = vec2(uRes.x / uRes.y, 1.0), dir = normalize(vec2(1.0, -0.6));
        float dmax = max(max(abs(dot(-o * asp, dir)), abs(dot((vec2(1.0, 0.0) - o) * asp, dir))), max(abs(dot((vec2(0.0, 1.0) - o) * asp, dir)), abs(dot((vec2(1.0) - o) * asp, dir))));
        float d1 = abs(dot((g - o) * asp, dir)) / dmax;
        float s1 = -0.05 + d1 * 1.2 + aRnd * 0.03, k1 = ss((uT - s1) / 0.3);
        // the settle (no second flip): the inner tiles press back a touch while their glaze turns into the wordmark,
        // closing in from the edges; the last, in the centre, are done at the hit (1.95 s)
        vec2 cq = (g - 0.5) * (uPort > 0.5 ? vec2(1.0, 1.25) : vec2(1.6, 1.0));
        float d2 = 1.0 - clamp(max(abs(cq.x), abs(cq.y)) * 1.6 + length(cq) * 0.4, 0.0, 1.2) / 1.2;
        float s2 = 1.2 + d2 * 0.68 + aRnd * 0.03;
        // the outermost ring of tiles keeps its colours: a border round the panel
        // (in portrait, two rows at the top and two at the bottom, so the wordmark keeps the full width)
        float border = uPort > 0.5 ? step(aCell.y, 1.5) + step(uGrid.y - 2.5, aCell.y) : step(aCell.x, 0.5) + step(uGrid.x - 1.5, aCell.x) + step(aCell.y, 0.5) + step(uGrid.y - 1.5, aCell.y);
        // portrait: a short run of tiles right under ".news" stays amber and never turns into the card
        float cx = (aCell.x + 0.5) * uTile;
        float run = uRun.w * step(abs(aCell.y - uRun.x), 0.1) * step(uRun.y - uTile * 0.3, cx) * step(cx, uRun.z + uTile * 0.3);
        // the inner tiles snap to the navy card one by one, in the wave's order (a cut, not a fade), with a small tap back
        float k2 = border > 0.5 || run > 0.5 ? 0.0 : ss((uT - s2) / 0.05);
        float tap = border > 0.5 || run > 0.5 ? 0.0 : sin(PI * clamp((uT - s2) / 0.2, 0.0, 1.0));
        float ang = PI * k1;
        float z = sin(PI * k1) * uTile * 0.35 - tap * uTile * 0.1;
        float sz = uTile - uGap;
        vec3 p = vec3(position.xy * sz, 0.0);
        p = vec3(p.x * cos(ang), p.y, -p.x * sin(ang) + z);
        vec2 c = vec2((aCell.x + 0.5) * uTile - uRes.x * 0.5, uRes.y * 0.5 - (aCell.y + 0.5) * uTile);
        p.xy += c;
        vUv = uv; vAng = ang; vRnd = aRnd; vK2 = k2; vBorder = step(0.5, border); vRun = run;
        vAcc = step(length(vec2((aCell.x + 0.5) * uTile, (aCell.y + 0.5) * uTile) - uAcc), uAccR);
        vScr = vec2((aCell.x + 0.5) * uTile - position.x * sz, (aCell.y + 0.5) * uTile - position.y * sz) / uRes;   // where this point lands on screen once turned over (the back face, so x is mirrored)
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: `uniform float uT; uniform sampler2D uWM; uniform float uSheen; uniform vec2 uRes; uniform float uTile;
      varying vec2 vUv; varying vec2 vScr; varying float vAng; varying float vRnd; varying float vHide; varying float vK2; varying float vBorder; varying float vAcc; varying float vRun;
      #define PI 3.14159265
      ${MOTIF}
      void main(){
        if (vHide > 0.5) discard;
        vec2 p = vUv * 2.0 - 1.0; float w = 2.5 / uTile;
        float m = motif(p, w);
        float shade = 0.72 + 0.28 * abs(cos(vAng));   // one gentle dip while a tile is side-on, no flicker
        vec3 teal = vec3(0.373, 0.816, 0.773), amber = vec3(1.0, 0.784, 0.341);
        vec3 c;
        if (gl_FrontFacing) c = tealFace(p, m, 0.9);   // face one: the teal field, the motif in navy
        else {                                    // face two: amber or deep navy, the motif inverted; the inner ones then settle into the wordmark
          vec3 navyB = vec3(0.09, 0.17, 0.26);
          vec3 col = vRnd < 0.42 || vRun > 0.5 ? mix(amber, vec3(0.043, 0.078, 0.125), m * 0.85) : mix(navyB, teal, m * 0.7);
          col *= 0.92 + 0.12 * (1.0 - length(p) * 0.4);
          // the end card: in the last second the border settles to teal at about 60 %, amber kept only on the few
          // border tiles nearest the amber rule under ".news"
          float k3 = smoothstep(2.0, 2.45, uT) * vBorder;
          vec3 endB = vAcc > 0.5 ? mix(amber, vec3(0.043, 0.078, 0.125), m * 0.85) : tealFace(p, m, 0.6);
          col = mix(col, endB, k3);
          vec3 wm = texture2D(uWM, vec2(vScr.x, 1.0 - vScr.y)).rgb + teal * m * 0.045 * (1.0 - smoothstep(0.0, 1.0, (uT - 2.2) * 2.0) * 0.6);
          c = mix(col, wm, vK2);
        }
        // the glaze: a soft highlight at the top left of each tile, and the sheen after the hit
        c += vec3(1.0) * 0.05 * smoothstep(1.4, 0.0, length(p - vec2(-0.7, 0.7))) * (1.0 - 0.7 * vK2);
        float sh = exp(-pow((vScr.x + vScr.y * 0.4 - uSheen) * 18.0, 2.0)); c += vec3(1.0, 0.9, 0.7) * sh * 0.08;
        gl_FragColor = vec4(c * shade, 1.0);
      }` }));
  const tiles = new THREE.Mesh(geo, mat); tiles.frustumCulled = false; geo.instanceCount = MAXC * MAXR; scene.add(tiles);

  const hudCv = document.createElement('canvas'), g = hudCv.getContext('2d');
  const hudTex = keep(new THREE.CanvasTexture(hudCv)); hudTex.colorSpace = THREE.SRGBColorSpace; hudTex.minFilter = THREE.LinearFilter; hudTex.generateMipmaps = false;
  const hudScene = new THREE.Scene(), hudCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  hudScene.add(new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.MeshBasicMaterial({ map: hudTex, transparent: true, depthTest: false, depthWrite: false }))));

  function render(t0, W, H) {
    const t = reduced ? 2.95 : clamp(t0, 0, 3);
    const port = H > W, u = Math.min(W, H) / 720;
    renderer.setSize(W, H, false); if (hudCv.width !== W || hudCv.height !== H) { hudCv.width = W; hudCv.height = H; }
    drawPlate(W, H);
    const cols = port ? 9 : 16, rows = port ? 16 : 9, tile = Math.max(W / cols, H / rows);
    U.uT.value = t; U.uGrid.value.set(cols, rows); U.uTile.value = tile; U.uRes.value.set(W, H); U.uPort.value = port ? 1 : 0;
    U.uGap.value = lerp(tile * 0.05, 0, ease(prog(t, T_GROUT[0], T_GROUT[1])));
    U.uSheen.value = lerp(-0.4, 1.8, prog(t, HIT + 0.05, HIT + 0.85));
    { const bx = markBox(W, H), ax = bx.mx + bx.mW, ay = bx.my + bx.mS * 0.16; let dmin = 1e9;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const border = port ? r < 2 || r > rows - 3 : c === 0 || c === cols - 1 || r === 0 || r === rows - 1;
        if (border) dmin = Math.min(dmin, Math.hypot((c + 0.5) * tile - ax, (r + 0.5) * tile - ay));
      }
      // landscape: amber stays on the right-hand border tiles nearest the end of the rule. Portrait: the border bands
      // are far from the word, so the accent is a short run of tiles in the row right under ".news" instead.
      U.uAcc.value.set(ax, ay); U.uAccR.value = port ? 0 : dmin + tile * 0.75;
      U.uRun.value.set(Math.floor(ay / tile) + 1, bx.mx + bx.mW - tile * 2.2, bx.mx + bx.mW - tile * 0.45, port ? 1 : 0); /* two tiles, ending under the 's' (creative director, 30 Nov) */ }
    // the camera: the wall exactly fills the frame at z=0, then a slow push after the hit
    const push = 1 - 0.035 * ease(prog(t, HIT, 3)), fov = 30;
    cam.fov = fov; cam.aspect = W / H; cam.position.set(0, 0, (H / 2) / Math.tan(fov * Math.PI / 360) * push); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix();

    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.textBaseline = 'alphabetic'; g.globalAlpha = 1;
    // the hit: a flash from the centre
    const fl = Math.exp(-Math.pow((t - HIT - 0.04) / 0.14, 2));   // one soft warm swell round the hit, no hard edge
    if (fl > 0.01) { const rg = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * 0.55); rg.addColorStop(0, `rgba(255,214,120,${0.2 * fl})`); rg.addColorStop(1, 'rgba(255,200,87,0)'); g.fillStyle = rg; g.fillRect(0, 0, W, H); }
    const b = markBox(W, H), lk = sstep(prog(t, T_LINE[0], T_LINE[1]));
    if (lk > 0) {
      const ps = 1 / push, ly = H / 2 + ((port ? (U.uRun.value.x + 1) * tile + b.mS * 0.42 : b.my + b.mS * 0.62) - H / 2) * ps + (1 - lk) * 14 * u;   // portrait: below the amber run
      // the amber rule sits under ".news", drawing in from the left of it
      const rx0 = W / 2 + (b.mx + b.w1 + b.mS * 0.08 - W / 2) * ps, rx1 = W / 2 + (b.mx + b.mW - W / 2) * ps, ry = H / 2 + (b.my + b.mS * 0.16 - H / 2) * ps;
      g.globalAlpha = 1; g.fillStyle = AMBER; g.fillRect(rx0, ry, (rx1 - rx0) * ease(lk), Math.max(3, 4 * u));
      g.globalAlpha = lk;
      txt(g, LINE, W / 2, ly + b.mS * 0.1, Math.round(b.mS * 0.3 * ps), 400, INK, 'center', b.mS * 0.012); g.globalAlpha = 1;
    }
    // the label, small, on a dark chip so it reads over amber tiles too
    const ls = Math.round(15 * u), lw = tw(g, LABEL, ls, 500, 0.3);
    g.fillStyle = 'rgba(4,8,13,0.72)'; g.fillRect(W - 22 * u - lw - 10 * u, H - 20 * u - ls - 4 * u, lw + 20 * u, ls + 14 * u);
    txt(g, LABEL, W - 22 * u, H - 20 * u, ls, 500, 'rgba(214,224,232,0.9)', 'right', 0.3);
    hudTex.needsUpdate = true;
    renderer.autoClear = true; renderer.render(scene, cam);
    renderer.autoClear = false; renderer.render(hudScene, hudCam); renderer.autoClear = true;
  }
  function dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
