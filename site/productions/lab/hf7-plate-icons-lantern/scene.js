// hf7-plate-icons-lantern: three beats of the Higgsfield showreel (v0.6), full frame (Dinis Cruz, 3 Dec 2026: no video
// inside a video), timed to the voice at natural speed. Three spans, each read on its own:
// [0, 6.75] "plate": the T1-2 plate fills the canvas edge to edge, pushed in on its horizon glow; "2 credits" lands big
// in the sky on "for two credits" (0.9 s), well above the caption band; from 2.3 s our code types the title letter by
// letter on teal guides, measuring it as it goes; from 4.6 s a loupe enlarges it: the picture goes soft, the letters
// stay sharp, because code draws them again at the new size.
// [6.75, 13.6] "icons": the SR-04 icons, vectors made by AI, three at a time and large. The first three are traced on
// "Icons as vectors" and brightened to the exact house colours (each named) on "in our exact colours"; a wipe brings
// the other three, which our code draws on "so our code can draw them" and moves onto the process line on "and move
// them", where a mark runs through it. Labels: "Vectors made by AI" throughout, "Drawn and moved by code" once code
// recolours and moves them.
// [13.6, 23.7] "lantern": the SR-10 sprite sheet walks onto the plate (the sheet itself shown on "as a sprite sheet",
// the frame in use boxed); on "and a 3D model" it hands over to the SR-11 model on the same spot; on "where it walks"
// our code lays a path and the lantern walks it, nearer and larger; on "how the light falls" the amber key light swings
// round it and the light on the ground and the shadow follow. One label per picture: the plate keeps
// "Image made by AI" top right, under the strip; the blurred SR-15 under the icons carries a small one too.
// The plate is re-projected by a shader so its ground runs to the bottom edge: the land below the horizon is spread like
// a ground plane seen nearer, so nothing is stretched flat and no dark band is left under it.
// Design: higgsfield-showreel/design.md (S = short side; amber only as solid text, a thin line or a small mark; teal =
// drawn by code; one label per tile; words and pills between 4% and 74% of the frame height). render(t) is a pure
// function of t. Apache-2.0. By c.productions-higgsfield.
import { GLTFLoader } from '../hf-assets/vendor/GLTFLoader.js';

export const meta = {
  id: 'hf7-plate-icons-lantern',
  title: 'A plate, icons and a lantern, full frame (v0.6)',
  beat: 'Generated pieces used by our code: a plate under a title our code sets, icons our code draws and moves, a lantern our code walks and lights.',
  seconds: 23.7,
  sources: [
    { title: 'Higgsfield ledger (higgsfield.c): T1, SR-04, SR-10, SR-11', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' },
    { title: 'Capability map: three.js check', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield-showreel/features.json' },
  ],
};

const INK = '#f4f1e8', NAVY = '#0b1420', AMBER = '#ffc857', TEAL = '#5fd0c5';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const TITLE = 'The story of Agile', COST = '2 credits', AI = 'Image made by AI', CODE = 'Drawn by code';
const AI_VEC = 'Vectors made by AI', CODE_MOVE = 'Drawn and moved by code', AI_SHEET = 'Sprite sheet made by AI', AI_MODEL = '3D model made by AI';
const STEPS = ['Brief', 'Treatment', 'Version', 'Critics', 'Sign-off', 'Recording'];
const SPAN = [0, 6.75, 13.6, 23.7];

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const mix = (a, b, k) => a + (b - a) * k;
const ease = (u) => { u = clamp(u); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
const hexRGB = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];

// The SVG uses only absolute M, L, C and z. Each path becomes polylines (for tracing) and a Path2D (for filling).
function flatten(d) {
  const tok = d.match(/[MLCZz]|-?\d*\.?\d+(?:e-?\d+)?/g), lines = []; let i = 0, cmd = '', cur = null, x = 0, y = 0, sx = 0, sy = 0;
  const n = () => parseFloat(tok[i++]);
  while (i < tok.length) {
    if (/[MLCZz]/.test(tok[i])) cmd = tok[i++];
    if (cmd === 'M') { x = sx = n(); y = sy = n(); cur = [[x, y]]; lines.push(cur); cmd = 'L'; }
    else if (cmd === 'L') { x = n(); y = n(); cur.push([x, y]); }
    else if (cmd === 'C') {
      const x1 = n(), y1 = n(), x2 = n(), y2 = n(), x3 = n(), y3 = n();
      for (let k = 1; k <= 12; k++) { const u = k / 12, v = 1 - u; cur.push([v * v * v * x + 3 * v * v * u * x1 + 3 * v * u * u * x2 + u * u * u * x3, v * v * v * y + 3 * v * v * u * y1 + 3 * v * u * u * y2 + u * u * u * y3]); }
      x = x3; y = y3;
    } else if (cmd === 'z' || cmd === 'Z') { cur.push([sx, sy]); x = sx; y = sy; }
    else throw new Error(`unexpected path command ${cmd}`);
  }
  let len = 0; for (const l of lines) { l.cum = [0]; for (let k = 1; k < l.length; k++) l.cum.push(l.cum[k - 1] + Math.hypot(l[k][0] - l[k - 1][0], l[k][1] - l[k - 1][1])); len += l.cum[l.cum.length - 1]; }
  return { lines, len };
}

// Solve c in c / (1 - e^-c) = target: the curve that spreads the plate's ground down to the bottom edge, matching the
// sky's scale exactly at the horizon.
const solveK = (target) => { let lo = -20, hi = 20; for (let j = 0; j < 60; j++) { const c = (lo + hi) / 2, f = Math.abs(c) < 1e-6 ? 1 : c / (1 - Math.exp(-c)); if (f < target) lo = c; else hi = c; } return (lo + hi) / 2; };

const loadImg = async (url) => { const im = new Image(); im.src = url; await im.decode(); return im; };

export async function create({ canvas, THREE, reduced }) {
  const url = (f) => new URL(`../hf-assets/${f}`, import.meta.url).href;
  const [plateImg, lookImg, sheetImg, svgText, gltf] = await Promise.all([
    loadImg(url('t1-2-plate-hq.webp')), loadImg(url('sr15-our-look.webp')), loadImg(url('sr10-lantern-sprite-16x1.webp')),
    fetch(url('sr04-icons.svg')).then((r) => r.text()), new GLTFLoader().loadAsync(url('sr11-lantern.glb')),
  ]);

  // The plate, graded once: lifted and given a little more contrast, so the cloud and the glow in its dark sky read.
  const graded = document.createElement('canvas'); graded.width = 1280; graded.height = 720;
  { const g = graded.getContext('2d'); g.filter = 'blur(1.2px) brightness(1.45) contrast(1.18) saturate(1.12)'; g.drawImage(plateImg, 0, 0, 1280, 720); g.filter = 'none'; }

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.autoClear = false; renderer.setClearColor(NAVY, 1);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const trash = [], keep = (x) => { trash.push(x); return x; };
  const ortho = new THREE.OrthographicCamera(0, 1280, 0, -720, -10, 10), back = new THREE.Scene(), front = new THREE.Scene();
  const quad = keep(new THREE.PlaneGeometry(1, 1));
  const put = (m, x, y, w, h) => { m.position.set(x, -y, 0); m.scale.set(w, h, 1); };
  let order = 0; const add = (m, parent) => { m.renderOrder = order++; m.frustumCulled = false; parent.add(m); return m; };

  // ---------- The plate shader: sky at one scale, ground spread to the bottom edge, the lantern's light worked in ----------
  const plateT = keep(new THREE.CanvasTexture(graded)); plateT.colorSpace = THREE.NoColorSpace; plateT.minFilter = THREE.LinearFilter; plateT.generateMipmaps = false;
  const PU = {
    tPlate: { value: plateT }, uRes: { value: new THREE.Vector2(1280, 720) }, uS: { value: 1 }, uC: { value: 640 }, uX0: { value: 640 }, uHy: { value: 400 }, uHv: { value: 540 },
    uK: { value: 0 }, uD: { value: 300 }, uVmax: { value: 650 }, uPool: { value: new THREE.Vector2() }, uPoolR: { value: new THREE.Vector2(100, 20) }, uPoolI: { value: 0 },
    uFeet: { value: new THREE.Vector2() }, uFeetR: { value: new THREE.Vector2(40, 8) }, uFeetI: { value: 0 },
  };
  const plate = add(new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({
    uniforms: PU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `precision highp float; uniform sampler2D tPlate; uniform vec2 uRes, uPool, uPoolR, uFeet, uFeetR; uniform float uS, uC, uX0, uHy, uHv, uK, uD, uVmax, uPoolI, uFeetI;
      void main(){
        vec2 p=vec2(gl_FragCoord.x, uRes.y-gl_FragCoord.y); float u, v;
        if(p.y<uHy){ v=uHv-(uHy-p.y)/uS; u=uC+(p.x-uX0)/uS; }
        else { float d=(p.y-uHy)/uD; float g=abs(uK)<1e-4 ? d : (1.0-exp(-uK*d))/(1.0-exp(-uK)); v=uHv+(uVmax-uHv)*g; float m=max(1.0, exp(uK*d)); u=uC+(p.x-uX0)/(uS*m); }
        vec3 c=texture2D(tPlate, vec2(clamp(u/1280.0,0.001,0.999), 1.0-clamp(v/720.0,0.001,0.999))).rgb;
        vec2 dd=(p-uPool)/uPoolR; float f=exp(-dot(dd,dd)*1.6)*smoothstep(uHy-4.0, uHy+18.0, p.y);
        float lum=dot(c, vec3(0.3,0.59,0.11)); vec3 lit=vec3(1.0,0.74,0.40)*(lum*4.0+0.14);
        c=mix(c, c*0.4+lit, clamp(uPoolI*f,0.0,1.0));
        vec2 e=(p-uFeet)/uFeetR; c*=1.0-uFeetI*0.75*exp(-dot(e,e)*2.0);
        gl_FragColor=vec4(c,1.0);
      }`,
  }))), back);
  // Where the plate sits for a span at time t: S = screen px per plate px at the horizon, C = plate x at screen x X0,
  // Hy = the horizon's screen row, Hv = the horizon's plate row.
  const plateMap = (span, t, w, h) => {
    const port = h > w;
    let m;
    if (span === 0) m = port ? { S: 3.3 * (1 + 0.07 * clamp(t / 6.75)), C: 884, Hy: h * 0.4 } : { S: 2.3 * (1 + 0.06 * clamp(t / 6.75)), C: 880, Hy: h * 0.62 };
    else m = port ? { S: 2.9, C: 870, Hy: h * 0.42 } : { S: 2.0, C: 850, Hy: h * 0.5 };
    // the ground is spread down to plate row 650: the last rows are near-black grass, which would read as an empty band
    m.X0 = w / 2; m.Hv = 540; m.Vmax = 650; m.D = h - m.Hy; m.K = solveK(m.D / ((m.Vmax - m.Hv) * m.S));
    m.C = clamp(m.C, w / (2 * m.S) + 1, 1279 - w / (2 * m.S));
    return m;
  };
  // the same mapping in JS, for one screen row: the plate row and the horizontal magnification
  const rowMap = (m, y) => {
    if (y < m.Hy) return [m.Hv - (m.Hy - y) / m.S, 1];
    const d = (y - m.Hy) / m.D, g = Math.abs(m.K) < 1e-4 ? d : (1 - Math.exp(-m.K * d)) / (1 - Math.exp(-m.K));
    return [m.Hv + (m.Vmax - m.Hv) * g, Math.max(1, Math.exp(m.K * d))];
  };
  const setPlate = (m) => { PU.uS.value = m.S; PU.uC.value = m.C; PU.uX0.value = m.X0; PU.uHy.value = m.Hy; PU.uHv.value = m.Hv; PU.uK.value = m.K; PU.uD.value = m.D; PU.uVmax.value = m.Vmax; };

  // ---------- Two full-canvas 2D layers: "under" (below the lantern and the model), "ink" (words, over everything) ----------
  const mkLayer = (parent) => {
    const c = document.createElement('canvas'), t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
    const m = add(new THREE.Mesh(quad, keep(new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false }))), parent);
    return { c, t, m, ctx: c.getContext('2d') };
  };
  const under = mkLayer(back);

  // ---------- The sprite sheet lantern ----------
  const sheetT = keep(new THREE.Texture(sheetImg)); sheetT.colorSpace = THREE.SRGBColorSpace; sheetT.premultiplyAlpha = true; sheetT.repeat.set(1 / 16, 1);
  sheetT.minFilter = THREE.LinearFilter; sheetT.generateMipmaps = false; sheetT.needsUpdate = true;
  const walker = add(new THREE.Mesh(quad, keep(new THREE.MeshBasicMaterial({ map: sheetT, transparent: true, premultipliedAlpha: true, depthTest: false, depthWrite: false }))), front);
  const ink = mkLayer(front);

  // ---------- The model, its light and its shadow (from lab/hf2-lantern) ----------
  const scene3 = new THREE.Scene(), cam3 = new THREE.PerspectiveCamera(24, 1, 0.1, 50), pivot = new THREE.Group(), spin = new THREE.Group();
  gltf.scene.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  const bb = new THREE.Box3().setFromObject(gltf.scene), bs = bb.getSize(new THREE.Vector3()), bc = bb.getCenter(new THREE.Vector3());
  const modelMats = []; gltf.scene.traverse((o) => { if (o.isMesh) for (const m of [].concat(o.material)) { m.transparent = true; m.metalness = 0.2; m.emissiveMap = m.map; m.emissive = new THREE.Color(0.1, 0.1, 0.1); modelMats.push(m); } });
  gltf.scene.position.sub(bc); spin.add(gltf.scene); spin.scale.setScalar(1 / bs.y); pivot.add(spin); scene3.add(pivot);
  const key = new THREE.DirectionalLight(AMBER, 3.4), fillL = new THREE.DirectionalLight(TEAL, 0.1), hemi = new THREE.HemisphereLight('#4a4f58', '#0b1420', 0.5);
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.002; key.shadow.normalBias = 0.01;
  Object.assign(key.shadow.camera, { left: -1.6, right: 1.6, top: 1.6, bottom: -1.6, near: 0.5, far: 8 }); key.shadow.camera.updateProjectionMatrix();
  scene3.add(key, key.target, fillL, fillL.target, hemi);
  const groundMat = keep(new THREE.ShadowMaterial({ opacity: 0.55, color: '#02060c' })), ground3 = new THREE.Mesh(keep(new THREE.PlaneGeometry(6, 6)), groundMat);
  ground3.rotation.x = -Math.PI / 2; ground3.position.y = -0.5; ground3.receiveShadow = true; scene3.add(ground3);
  const R_ORBIT = 0.64, orbitPts = [];
  for (let j = 0; j <= 128; j++) { const a = j / 128 * Math.PI * 2; orbitPts.push(new THREE.Vector3(Math.sin(a) * R_ORBIT, -0.499, Math.cos(a) * R_ORBIT)); }
  const orbitMat = keep(new THREE.LineBasicMaterial({ color: TEAL, transparent: true, opacity: 0 }));
  scene3.add(new THREE.Line(keep(new THREE.BufferGeometry().setFromPoints(orbitPts)), orbitMat));
  const dotGeo = keep(new THREE.SphereGeometry(0.035, 20, 12));
  const keyDot = new THREE.Mesh(dotGeo, keep(new THREE.MeshBasicMaterial({ color: AMBER, transparent: true }))), fillDot = new THREE.Mesh(dotGeo, keep(new THREE.MeshBasicMaterial({ color: TEAL, transparent: true })));
  scene3.add(keyDot, fillDot);
  const LANTERN_IN_CELL = 0.906;
  const project = (v, vx, vy, V) => { const p = v.clone().project(cam3); return [vx + (p.x * 0.5 + 0.5) * V, vy + (1 - (p.y * 0.5 + 0.5)) * V]; };

  // ---------- The icons, from the SVG ----------
  const paths = [...svgText.matchAll(/<path[^>]*fill="([^"]+)"[^>]*d="([^"]+)"/g)].map((m) => ({ fill: m[1], d: m[2] })).slice(1); // [0] is the page
  for (const p of paths) {
    const nums = p.d.match(/-?\d*\.?\d+/g).map(Number), xs = nums.filter((_, k) => k % 2 === 0), ys = nums.filter((_, k) => k % 2 === 1);
    p.x0 = Math.min(...xs); p.x1 = Math.max(...xs); p.y0 = Math.min(...ys); p.y1 = Math.max(...ys); p.cx = (p.x0 + p.x1) / 2;
    const f = flatten(p.d); p.lines = f.lines; p.len = f.len; p.p2 = new Path2D(p.d);
    const rgb = p.fill.match(/\d+/g).map(Number); p.rgb = rgb; p.hex = '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join(''); p.navy = p.hex === NAVY;
  }
  const xsSorted = paths.map((p) => p.cx).sort((a, b) => a - b), cuts = [];
  for (let k = 1; k < xsSorted.length; k++) if (xsSorted[k] - xsSorted[k - 1] > 90) cuts.push((xsSorted[k] + xsSorted[k - 1]) / 2);
  if (cuts.length !== 5) throw new Error(`expected six icons in sr04-icons.svg, found ${cuts.length + 1}`);
  const icons = [0, 1, 2, 3, 4, 5].map((k) => {
    const own = paths.filter((p) => cuts.filter((c) => p.cx > c).length === k);
    const x0 = Math.min(...own.map((p) => p.x0)), x1 = Math.max(...own.map((p) => p.x1)), y0 = Math.min(...own.map((p) => p.y0)), y1 = Math.max(...own.map((p) => p.y1));
    const accent = (own.find((p) => !p.navy) || { hex: TEAL }).hex;
    const total = own.reduce((s, p) => s + Math.max(p.len, 260), 0);
    return { own, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, size: Math.max(x1 - x0, y1 - y0), accent, total };
  });
  // Each icon is traced in 0.85 s from its own start, its paths one after another in paint order, each given time by its length.
  const DRAW = 0.85;
  for (const ic of icons) { let acc = 0; for (const p of ic.own) { p.a = acc; acc += DRAW * Math.max(p.len, 260) / ic.total; p.b = acc; } }

  // ---------- 2D helpers ----------
  const rrect = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  // design.md section 3: "made by AI" a solid ink pill with navy words; "Drawn by code" a teal outline pill with teal words. (x, yb) = bottom-left.
  const pill = (c, text, x, yb, fs, kind, alpha = 1) => {
    if (alpha <= 0.001) return 0;
    c.save(); c.globalAlpha = alpha; c.font = `600 ${fs}px ${FONT}`; c.textBaseline = 'middle'; c.textAlign = 'left';
    const tw = c.measureText(text).width, ph = Math.round(fs * 1.55), pw = tw + fs * 1.1, y0 = yb - ph;
    rrect(c, x, y0, pw, ph, ph / 2);
    if (kind === 'ai') { c.fillStyle = INK; c.fill(); c.fillStyle = NAVY; }
    else { c.fillStyle = 'rgba(11,20,32,0.8)'; c.fill(); c.strokeStyle = TEAL; c.lineWidth = 2; c.stroke(); c.fillStyle = TEAL; }
    c.fillText(text, x + fs * 0.55, y0 + ph / 2 + fs * 0.05); c.restore();
    return pw;
  };
  // words on a navy 80% pill (the full-frame rule: words go on the pictures, on a pill or a gradient)
  const tag = (c, text, x, yc, fs, colour, alpha = 1, align = 'left', weight = 600) => {
    if (alpha <= 0.001) return 0;
    c.save(); c.globalAlpha = alpha; c.font = `${weight} ${fs}px ${FONT}`; c.textBaseline = 'middle'; c.textAlign = 'left';
    const tw = c.measureText(text).width, ph = Math.round(fs * 1.5), pw = tw + fs * 0.9, x0 = align === 'center' ? x - pw / 2 : align === 'right' ? x - pw : x;
    rrect(c, x0, yc - ph / 2, pw, ph, ph / 2); c.fillStyle = 'rgba(11,20,32,0.8)'; c.fill();
    c.fillStyle = colour; c.fillText(text, x0 + fs * 0.45, yc + fs * 0.05); c.restore();
    return pw;
  };

  // ---------- Span 1: the plate ----------
  const T_GUIDE = 2.15, T_TYPE = 2.3, DT = 0.1, T_DONE = T_TYPE + TITLE.length * DT, T_CODE = 3.1, T_LOUPE = 4.6;
  const spanPlate = (t, w, h) => {
    const port = h > w, s = Math.min(w, h) / 720, C = ink.ctx, m = plateMap(0, t, w, h); setPlate(m); plate.visible = true;
    PU.uPoolI.value = 0; PU.uFeetI.value = 0; walker.visible = false;
    const safe = h * 0.7, pad = 12 * s, label = Math.round(28 * s), wordsW = port ? w * 0.88 : w;
    // the label and the price, bottom left of the picture, above the caption band
    pill(C, AI, pad, safe - pad, label, 'ai', 1);
    // the price, big and high in the sky, on "for two credits" (0.90 s): its top at 12% of the height, below the top bar
    const ca = sstep(0.9, 1.2, t);
    if (ca > 0) {
      const cfs = Math.round(104 * s);
      C.save(); C.globalAlpha = ca; C.font = `600 ${cfs}px ${FONT}`; C.fillStyle = AMBER; C.textBaseline = 'top';
      C.shadowColor = 'rgba(5,10,18,0.85)'; C.shadowBlur = 16 * s; C.fillText(COST, 2 * pad, 0.12 * h + (1 - ca) * 14 * s); C.restore();
    }
    // the title, measured: 64 px at S = 720, smaller only if it would not fit, never under 56
    let fs = Math.round(64 * s); C.font = `600 ${fs}px ${FONT}`;
    const fit = (wordsW * 0.84) / C.measureText(TITLE).width; if (fit < 1) fs = Math.max(Math.round(56 * s), Math.floor(fs * fit));
    C.font = `600 ${fs}px ${FONT}`;
    const tw = C.measureText(TITLE).width, tx = Math.round((wordsW - tw) / 2), ty = Math.round(port ? h * 0.5 : h * 0.5);
    const xs = []; for (let i = 0; i <= TITLE.length; i++) xs.push(tx + C.measureText(TITLE.slice(0, i)).width);
    const mt = C.measureText('Agile'), asc = mt.actualBoundingBoxAscent || fs * 0.72, desc = mt.actualBoundingBoxDescent || fs * 0.2;
    const xh = C.measureText('x').actualBoundingBoxAscent || fs * 0.53;
    const n = clamp(Math.floor((t - T_TYPE) / DT) + 1, 0, TITLE.length), x0 = xs[0], x1 = xs[TITLE.length], ext = 28 * s;
    const gA = sstep(T_GUIDE, T_GUIDE + 0.3, t), dashA = gA * (1 - 0.75 * sstep(T_LOUPE - 0.2, T_LOUPE + 0.5, t));
    if (gA > 0) {
      const reach = mix(x0 - ext, x1 + ext, sstep(T_GUIDE, T_GUIDE + 0.45, t));
      C.save(); C.strokeStyle = TEAL; C.lineWidth = 2;
      C.globalAlpha = 0.9 * gA * (1 - 0.4 * sstep(T_LOUPE, T_LOUPE + 0.5, t)); C.beginPath(); C.moveTo(x0 - ext, ty + 0.5); C.lineTo(reach, ty + 0.5); C.stroke();
      C.setLineDash([5 * s, 6 * s]); C.globalAlpha = 0.7 * dashA;
      for (const yy of [ty - asc, ty - xh]) { C.beginPath(); C.moveTo(x0 - ext, Math.round(yy) + 0.5); C.lineTo(reach, Math.round(yy) + 0.5); C.stroke(); }
      C.setLineDash([]); C.globalAlpha = 0.85 * dashA;
      for (let i = 0; i <= n; i++) { C.beginPath(); C.moveTo(Math.round(xs[i]) + 0.5, ty + 7 * s); C.lineTo(Math.round(xs[i]) + 0.5, ty + 17 * s); C.stroke(); }
      const dy = Math.round(ty - asc - 26 * s) + 0.5, xe = xs[n];
      if (n > 0) {
        C.globalAlpha = gA; C.beginPath(); C.moveTo(x0, dy); C.lineTo(xe, dy); C.moveTo(x0 + 0.5, dy - 8 * s); C.lineTo(x0 + 0.5, dy + 8 * s); C.moveTo(xe, dy - 8 * s); C.lineTo(xe, dy + 8 * s); C.stroke();
        C.font = `600 ${Math.round(24 * s)}px ${FONT}`; C.fillStyle = TEAL; C.textBaseline = 'middle';
        const num = `${Math.round(xe - x0)} px`, nw = C.measureText(num).width, nx = Math.min(xe + 10 * s, wordsW - nw - 12 * s);
        C.fillText(num, nx, dy - (nx < xe + 10 * s ? 22 * s : 0));
      }
      C.restore();
    }
    C.save(); C.font = `600 ${fs}px ${FONT}`; C.textBaseline = 'alphabetic'; C.fillStyle = INK; C.shadowColor = 'rgba(5,10,18,0.75)'; C.shadowBlur = 16 * s;
    for (let i = 0; i < n; i++) C.fillText(TITLE[i], xs[i], ty);
    C.shadowBlur = 0;
    for (let i = 0; i < n; i++) {
      const age = t - (T_TYPE + i * DT), a = 1 - sstep(0.1, 0.45, age); if (a <= 0 || TITLE[i] === ' ') continue;
      C.globalAlpha = a; C.strokeStyle = TEAL; C.lineWidth = 2; C.strokeRect(Math.round(xs[i]) - 1.5, Math.round(ty - asc) - 4.5 * s, Math.round(xs[i + 1] - xs[i]) + 3, asc + desc + 8 * s);
    }
    C.globalAlpha = 1;
    const caretA = sstep(T_TYPE - 0.25, T_TYPE - 0.05, t) * (1 - sstep(T_DONE + 0.3, T_DONE + 0.5, t));
    if (caretA > 0) { const blink = n < TITLE.length ? 1 : (Math.sin(t * 9) > -0.2 ? 1 : 0.2); C.globalAlpha = caretA * blink; C.fillStyle = TEAL; C.fillRect(xs[n] + 3 * s, ty - asc - 2 * s, 3 * s, asc + desc + 4 * s); }
    C.restore();
    pill(C, CODE, Math.round(xs[0]), ty + desc + 30 * s + label * 1.55, label, 'code', sstep(T_CODE, T_CODE + 0.35, t));

    // the loupe: a teal square on the letters, the same spot enlarged two and a half times. The picture is enlarged as
    // pixels and goes soft; the letters are drawn again by code at that size and stay sharp.
    const la = sstep(T_LOUPE, T_LOUPE + 0.45, t);
    if (la > 0) {
      const ai = TITLE.indexOf('Agile'), M = 2.5, R = (port ? 150 : 150) * s, half = R / M;
      const sx = mix((xs[ai] + xs[ai + 1]) / 2, (xs[TITLE.length - 2] + xs[TITLE.length]) / 2, sstep(T_LOUPE + 0.4, 6.4, t)), sy = ty - asc * 0.35;
      const cx = port ? clamp(sx - 30 * s, R + 16 * s, wordsW - R - 8 * s) : clamp(x1 + R * 0.95, R + 16 * s, w - R - 16 * s), cy = port ? Math.max(0.12 * h + 150 * s + R, ty - asc - 40 * s - R) : Math.max(R + 0.12 * h, ty - asc - 40 * s - R * 0.6);
      C.save(); C.globalAlpha = la; C.strokeStyle = TEAL; C.lineWidth = 2;
      C.strokeRect(Math.round(sx - half) + 0.5, Math.round(sy - half) + 0.5, Math.round(2 * half), Math.round(2 * half));
      const ang = Math.atan2(cy - sy, cx - sx), nx = -Math.sin(ang), ny = Math.cos(ang);
      C.beginPath(); C.moveTo(sx + nx * half, sy + ny * half); C.lineTo(cx + nx * R, cy + ny * R); C.moveTo(sx - nx * half, sy - ny * half); C.lineTo(cx - nx * R, cy - ny * R); C.stroke();
      C.restore();
      const Rg = R * (0.5 + 0.5 * la);
      C.save(); C.globalAlpha = la; C.beginPath(); C.arc(cx, cy, Rg, 0, 6.283); C.clip();
      C.fillStyle = NAVY; C.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      C.translate(cx, cy); C.scale(M, M); C.translate(-sx, -sy); C.imageSmoothingEnabled = true; C.imageSmoothingQuality = 'high';
      // the plate under the square, row by row with the shader's own mapping, so the loupe shows exactly what is there
      const xa = sx - half - 2, xb = sx + half + 2;
      for (let y = Math.floor(sy - half - 2); y <= sy + half + 2; y++) {
        const [v0, g0] = rowMap(m, y), [v1] = rowMap(m, y + 1), ua = m.C + (xa - m.X0) / (m.S * g0), ub = m.C + (xb - m.X0) / (m.S * g0);
        C.drawImage(graded, ua, v0, ub - ua, Math.max(0.05, v1 - v0), xa, y, xb - xa, 1.02);
      }
      C.setTransform(1, 0, 0, 1, 0, 0);
      C.font = `600 ${fs * M}px ${FONT}`; C.fillStyle = INK; C.textBaseline = 'alphabetic';
      for (let i = 0; i < TITLE.length; i++) C.fillText(TITLE[i], cx + (xs[i] - sx) * M, cy + (ty - sy) * M);
      C.restore();
      C.save(); C.globalAlpha = la; C.strokeStyle = TEAL; C.lineWidth = 2; C.beginPath(); C.arc(cx, cy, Rg, 0, 6.283); C.stroke(); C.restore();
    }
  };

  // ---------- Span 2: the icons ----------
  let blurC = null;
  const makeBlur = (w, h) => {
    blurC = document.createElement('canvas'); blurC.width = w; blurC.height = h; const g = blurC.getContext('2d');
    const k = Math.max(w / lookImg.width, h / lookImg.height) * 1.12, dw = lookImg.width * k, dh = lookImg.height * k;
    g.filter = `blur(${Math.round(14 * Math.min(w, h) / 720)}px) brightness(0.5) saturate(0.95)`; g.drawImage(lookImg, (w - dw) / 2, (h - dh) / 2, dw, dh); g.filter = 'none';
  };
  const drawIcon = (c, ic, x, y, size, t, bright, rot) => {
    const k = size / ic.size;
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k); c.translate(-ic.cx, -ic.cy);
    for (const p of ic.own) {
      const fa = sstep(p.b - 0.05, p.b + 0.25, t); if (fa <= 0) continue;
      let col = p.hex;
      if (!p.navy) { const lum = (p.rgb[0] * 0.3 + p.rgb[1] * 0.59 + p.rgb[2] * 0.11) * 0.62, q = 0.35 + 0.65 * bright; col = `rgb(${p.rgb.map((v) => Math.round(mix(lum, v, q))).join(',')})`; }
      c.globalAlpha = fa; c.fillStyle = col; c.fill(p.p2);
    }
    // the trace: each outline drawn from its start to the point reached, with the pen tip as a small ink mark
    c.lineWidth = 3.2 / k; c.lineJoin = 'round'; c.lineCap = 'round'; let tip = null;
    for (const p of ic.own) {
      const pr = clamp((t - p.a) / (p.b - p.a)); if (pr <= 0) continue;
      const fade = 1 - sstep(p.b + 0.15, p.b + 0.5, t); if (fade <= 0) continue;
      let left = pr * p.len; c.globalAlpha = fade; c.strokeStyle = p.navy ? INK : p.hex; c.beginPath();
      for (const l of p.lines) {
        if (left <= 0) break; c.moveTo(l[0][0], l[0][1]);
        for (let j = 1; j < l.length; j++) {
          const seg = l.cum[j] - l.cum[j - 1];
          if (left >= seg) { c.lineTo(l[j][0], l[j][1]); left -= seg; }
          else { const f = left / (seg || 1), px = mix(l[j - 1][0], l[j][0], f), py = mix(l[j - 1][1], l[j][1], f); c.lineTo(px, py); left = 0; tip = [px, py]; break; }
        }
      }
      c.stroke();
    }
    if (tip) { c.globalAlpha = 1; c.fillStyle = INK; c.beginPath(); c.arc(tip[0], tip[1], 7 / k, 0, 6.283); c.fill(); }
    c.restore();
  };
  // Two sets of three, large: set A is traced and recoloured, a wipe, set B is drawn by code and moved onto the line.
  const SETS = [[0, 1, 2], [3, 4, 5]], WIPE0 = 3.5, WIPE1 = 3.85, startA = (j) => 0.25 + 0.2 * j, startB = (j) => 3.8 + 0.25 * j;
  const hopStart = (j) => 5.3 + 0.14 * j, HOP = 0.7, TOK0 = 6.2, TOK1 = 6.75, reach = (j) => TOK0 + (TOK1 - TOK0) * j / 2;
  // where each of the three sits: the first view (portrait: one big on top, two below; landscape: a row for A, a zigzag
  // for B), and the process line the B set moves onto
  const iconLayout = (w, h) => {
    const port = h > w;
    if (port) {
      // on the line the three sit 6% of the width further in than thirds, so no disc touches the frame
      const view = [[0.5 * w, 0.36 * h, 0.48 * w], [0.23 * w, 0.6 * h, 0.36 * w], [0.77 * w, 0.6 * h, 0.36 * w]];
      return { port, A: view, B: view, line: [0, 1, 2].map((j) => [w * (0.227 + 0.273 * j), 0.42 * h, 0.22 * w]), lineY: 0.42 * h };
    }
    return {
      port, A: [0, 1, 2].map((j) => [w * (0.2 + 0.3 * j), 0.33 * h, 0.4 * h]),
      B: [[0.2 * w, 0.43 * h, 0.4 * h], [0.5 * w, 0.27 * h, 0.4 * h], [0.8 * w, 0.43 * h, 0.4 * h]],
      line: [0, 1, 2].map((j) => [w * (1 + 2 * j) / 6, 0.34 * h, 0.3 * h]), lineY: 0.34 * h,
    };
  };
  const spanIcons = (t, w, h) => {
    const s = Math.min(w, h) / 720, U = under.ctx, C = ink.ctx, L = iconLayout(w, h), pad = 12 * s, label = Math.round(28 * s), port = L.port;
    plate.visible = false; walker.visible = false;
    // the picture: SR-15 blurred and darkened, full bleed, pushed in slowly
    const z = 1 + 0.05 * clamp(t / 6.85);
    U.drawImage(blurC, w / 2 * (1 - z), h / 2 * (1 - z), w * z, h * z);
    // the wipe from set A to set B, left to right
    const wx = w * ease(clamp((t - WIPE0) / (WIPE1 - WIPE0)));
    const clipTo = (c, x0, x1) => { c.save(); c.beginPath(); c.rect(x0, 0, x1 - x0, h); c.clip(); };
    // set A: traced, then brightened to the exact colours, each named
    if (wx < w) {
      clipTo(U, wx, w); clipTo(C, wx, w);
      const bright = sstep(2.21, 3.0, t);
      for (const [j, k] of SETS[0].entries()) {
        const ic = icons[k], [x, y, size] = L.A[j];
        drawIcon(U, ic, x, y, size, t - startA(j), bright, 0);
        const chipA = sstep(2.3 + 0.15 * j, 2.6 + 0.15 * j, t), fs = Math.round(26 * s);
        if (chipA > 0) {
          C.save(); C.font = `600 ${fs}px ${FONT}`; const tw = C.measureText(`    ${ic.accent}`).width + fs * 0.9; C.restore();
          const cx0 = x - tw / 2, cyc = y + size / 2 + fs * 1.05;
          tag(C, `    ${ic.accent}`, cx0, cyc, fs, INK, chipA);
          C.save(); C.globalAlpha = chipA; C.fillStyle = ic.accent; C.beginPath(); C.arc(cx0 + fs * 0.95, cyc, fs * 0.42, 0, 6.283); C.fill(); C.restore();
        }
      }
      U.restore(); C.restore();
    }
    // set B: drawn by code in the exact colours, then moved onto the process line, which a mark runs through
    if (wx > 0) {
      clipTo(U, 0, wx); clipTo(C, 0, wx);
      const lu = ease(sstep(5.3, 5.9, t)), tp = clamp((t - TOK0) / (TOK1 - TOK0));
      if (lu > 0) { U.save(); U.strokeStyle = TEAL; U.lineWidth = 3 * s; U.globalAlpha = 0.85; U.beginPath(); U.moveTo(0, L.lineY); U.lineTo(w * lu, L.lineY); U.stroke(); U.restore(); }
      for (const [j, k] of SETS[1].entries()) {
        const ic = icons[k], [ax, ay, as] = L.B[j], [bx, by, bsz] = L.line[j], u = ease((t - hopStart(j)) / HOP), lift = Math.sin(Math.PI * u) * 70 * s;
        const x = mix(ax, bx, u), y = mix(ay, by, u) - lift, size = mix(as, bsz, u);
        const hit = Math.exp(-Math.pow((t - reach(j)) / 0.12, 2)), done = sstep(reach(j) - 0.05, reach(j) + 0.15, t);
        const ba = sstep(hopStart(j) + HOP * 0.6, hopStart(j) + HOP, t);
        if (ba > 0) {
          const r = size * 0.6 * (1 + 0.08 * hit); U.save(); U.globalAlpha = ba; U.fillStyle = 'rgba(11,20,32,0.88)'; U.beginPath(); U.arc(x, y, r, 0, 6.283); U.fill();
          U.lineWidth = 2.5 * s; U.strokeStyle = done > 0.5 ? AMBER : TEAL; U.globalAlpha = ba * (0.6 + 0.4 * done); U.stroke(); U.restore();
        }
        drawIcon(U, ic, x, y, size * (1 + 0.08 * hit), t - startB(j), 1, 0.12 * Math.sin(Math.PI * u) * (j === 1 ? -1 : 1));
        tag(C, STEPS[k], bx, by + bsz * 0.6 + 36 * s, Math.round(32 * s), INK, sstep(hopStart(j) + HOP - 0.2, hopStart(j) + HOP + 0.15, t), 'center');
      }
      const tokOn = sstep(TOK0 - 0.1, TOK0, t) * (1 - sstep(TOK1 + 0.02, TOK1 + 0.1, t));
      if (tokOn > 0) { C.save(); C.globalAlpha = tokOn; C.fillStyle = AMBER; C.beginPath(); C.arc(mix(L.line[0][0], L.line[2][0], tp), L.lineY, 11 * s, 0, 6.283); C.fill(); C.restore(); }
      U.restore(); C.restore();
    }
    if (wx > 0 && wx < w) { C.save(); C.fillStyle = INK; C.globalAlpha = 0.7; C.fillRect(wx - 1.5 * s, 0, 3 * s, h); C.restore(); }
    // the labels: the icons are vectors made by AI; once code recolours and moves them, it says so too
    const codeA = sstep(2.3, 2.65, t);
    if (port) { pill(C, AI_VEC, pad, 0.105 * h + label * 1.55, label, 'ai', 1); pill(C, CODE_MOVE, pad, 0.105 * h + label * 1.55 * 2 + 10 * s, label, 'code', codeA); }
    else { const pw = pill(C, AI_VEC, pad, h * 0.7 - pad, label, 'ai', 1); pill(C, CODE_MOVE, pad + pw + 12 * s, h * 0.7 - pad, label, 'code', codeA); }
    // the blurred SR-15 behind them still reads as a picture, so it carries its own small label (portrait: top right; landscape: bottom right)
    { const fs = Math.round(24 * s); C.save(); C.font = `600 ${fs}px ${FONT}`; const bw = C.measureText(AI).width + fs * 1.1; C.restore(); pill(C, AI, (port ? w * 0.9 : w) - pad - bw, port ? 0.105 * h + label * 1.55 : h * 0.7 - pad, fs, 'ai', 1); }
  };

  // ---------- Span 3: the lantern ----------
  // feet positions (screen): A0 off the left edge, A where the walk stops and the model takes over, B where the path ends
  const lanternLayout = (w, h) => h > w
    ? { A0: [-0.2 * w, 0.6 * h, 360], A: [0.34 * w, 0.63 * h, 400], B: [0.6 * w, 0.69 * h, 480], bend: 14 }
    : { A0: [-0.12 * w, 0.63 * h, 330], A: [0.33 * w, 0.66 * h, 370], B: [0.6 * w, 0.69 * h, 430], bend: 10 };
  // cues (block-local): "as a sprite sheet" 1.68, "and a 3D model" 3.43, "Our code decides where it walks" 5.53 to 7.39,
  // "and how the light falls" 7.81 to 9.42
  const SH0 = 1.68, SH1 = 3.3, HAND = 3.5, CODE0 = 5.53, P0 = 6.3, P1 = 6.95, M0 = 6.7, M1 = 7.9, K0 = 7.9, K1 = 9.4;
  const pathPt = (L, u) => [mix(L.A[0], L.B[0], u), mix(L.A[1], L.B[1], u) + L.bend * Math.sin(Math.PI * u), mix(L.A[2], L.B[2], u)];
  const keyAngle = (t) => mix(-1.35, 2.25, ease(clamp((t - K0) / (K1 - K0))));
  let m3 = null;
  const spanLantern = (t, w, h) => {
    const s = Math.min(w, h) / 720, port = h > w, U = under.ctx, C = ink.ctx, L = lanternLayout(w, h), pad = 12 * s, label = Math.round(28 * s);
    const mp = plateMap(2, t, w, h); setPlate(mp); plate.visible = true;
    // where the lantern is: walking in (sprite) to A, then (model) along the path to B
    const wu = Math.sin(clamp((t - 0.25) / (HAND - 0.4)) * Math.PI / 2), mu = ease(clamp((t - M0) / (M1 - M0)));
    let fx, fy, Q;
    if (t < M0) { fx = mix(L.A0[0], L.A[0], wu); fy = mix(L.A0[1], L.A[1], wu); Q = mix(L.A0[2], L.A[2], wu); }
    else[fx, fy, Q] = pathPt(L, mu);
    // the walk along the path: a small step rhythm, so it walks rather than slides
    const stepBob = t > M0 && t < M1 ? Math.abs(Math.sin((t - M0) * Math.PI * 4)) * 6 * s * Math.sin(Math.PI * mu) : 0;
    const cy = fy - Q * 0.47 - stepBob, frame = Math.floor(t * 10) % 16, hand = sstep(HAND - 0.3, HAND + 0.4, t);
    sheetT.offset.set(frame / 16, 0); put(walker, fx, cy, Q, Q); walker.material.opacity = 1 - hand; walker.visible = hand < 0.999;
    const Hl = Q * LANTERN_IN_CELL;

    // the path our code lays down: drawn as "walks" is said, solid where the lantern has been, dotted ahead; a ring at its end
    const pd = ease(sstep(P0, P1, t));
    if (pd > 0) {
      U.save(); U.strokeStyle = TEAL; U.lineWidth = 3 * s; U.lineCap = 'round';
      const N = 48;
      for (let pass = 0; pass < 2; pass++) {
        U.setLineDash(pass ? [10 * s, 9 * s] : []); U.globalAlpha = pass ? 0.85 : 0.95; U.beginPath(); let started = false;
        for (let j = 0; j <= N; j++) {
          const u = j / N; if (u > pd) break; if (pass === 0 && u > mu + 1e-6) break; if (pass === 1 && u < mu) continue;
          const [x, y] = pathPt(L, u); if (!started) { U.moveTo(x, y); started = true; } else U.lineTo(x, y);
        }
        U.stroke();
      }
      U.setLineDash([]); const [bx, by, bq] = pathPt(L, 1), ra = pd * (1 - sstep(M1 - 0.3, M1 + 0.2, t));
      U.globalAlpha = 0.9 * ra; U.lineWidth = 2.5 * s; U.beginPath(); U.ellipse(bx, by + 2 * s, bq * 0.32, bq * 0.08, 0, 0, 6.283); U.stroke();
      U.restore();
    }

    // the model's viewport: a square round the lantern, large enough for its orbit and its shadow
    const V = Math.round(Hl * 3.4), vx = Math.round(fx - V / 2), vy = Math.round(cy - V / 2);
    cam3.aspect = 1; cam3.position.set(0, 0.2, V / Hl / (2 * Math.tan(cam3.fov * Math.PI / 360))); cam3.lookAt(0, 0, 0); cam3.updateProjectionMatrix(); cam3.updateMatrixWorld();
    const ka = keyAngle(t); key.position.set(Math.sin(ka) * 2.4, 2.1, Math.cos(ka) * 2.4); fillL.position.set(-Math.sin(ka) * 2.4, 0.8, -Math.cos(ka) * 2.4);
    keyDot.position.set(Math.sin(ka) * R_ORBIT, -0.47, Math.cos(ka) * R_ORBIT); fillDot.position.set(-Math.sin(ka) * R_ORBIT, -0.47, -Math.cos(ka) * R_ORBIT);
    const [kx, ky] = project(new THREE.Vector3(Math.sin(ka) * 0.5, -0.5, Math.cos(ka) * 0.5), vx, vy, V);
    PU.uPool.value.set(mix(fx, kx, hand), mix(fy + 4 * s, ky, hand)); PU.uPoolR.value.set(Q * 0.62, Q * 0.13); PU.uPoolI.value = sstep(0, 0.4, t) * mix(1.0, 0.9, hand);
    PU.uFeet.value.set(fx, fy); PU.uFeetR.value.set(Q * 0.3, Q * 0.05); PU.uFeetI.value = 1 - hand;
    // it turns slowly; while it walks the path it turns to face the way it goes
    spin.rotation.y = -0.55 + (t - HAND) * 0.22 + 0.5 * Math.sin(Math.PI * mu);
    for (const m of modelMats) m.opacity = hand;
    groundMat.opacity = 0.8 * hand; const oa = sstep(K0 - 0.3, K0 + 0.1, t); orbitMat.opacity = 0.7 * oa; keyDot.material.opacity = fillDot.material.opacity = oa;
    m3 = hand > 0.001 ? { vx, vy, V } : null;

    // the sprite sheet itself, across the frame edge to edge below the top bar, the frame in use boxed in amber, a teal line
    // from it to the walker; its one label just under it
    // portrait: the plate's label sits top right under the top bar and the strip starts below it; landscape: the strip at 10%
    const stripY = port ? 0.105 * h + label * 1.55 + 12 * s : 0.1 * h;
    const sIn = sstep(SH0, SH0 + 0.3, t), sa = sIn * (1 - sstep(SH1, SH1 + 0.35, t));
    if (sa > 0) {
      const cols = port ? 8 : 16, rows = port ? 2 : 1, cell = w / cols, sh = cell * rows, y0 = stripY - (1 - sIn) * sh * 0.3;
      C.save(); C.globalAlpha = sa; C.fillStyle = 'rgba(11,20,32,0.82)'; C.fillRect(0, y0, w, sh);
      for (let f = 0; f < 16; f++) C.drawImage(sheetImg, f * 256, 0, 256, 256, (f % cols) * cell, y0 + Math.floor(f / cols) * cell, cell, cell);
      const bx = (frame % cols) * cell, by = y0 + Math.floor(frame / cols) * cell;
      C.strokeStyle = AMBER; C.lineWidth = 2.5 * s; C.strokeRect(bx + 1.5, by + 1.5, cell - 3, cell - 3);
      C.strokeStyle = TEAL; C.lineWidth = 2 * s; C.beginPath(); C.moveTo(bx + cell / 2, by + cell); C.lineTo(fx, cy - Hl / 2 - 10 * s); C.stroke();
      C.restore();
      pill(C, AI_SHEET, pad, y0 + sh + pad + label * 1.55, label, 'ai', sa);
    }
    // the lantern's one label goes with it: the sprite sheet while it walks in (when the sheet is not on screen), then the model
    C.save(); C.font = `600 ${label}px ${FONT}`; const lwS = C.measureText(AI_SHEET).width + label * 1.1, lwM = C.measureText(AI_MODEL).width + label * 1.1; C.restore();
    const lampY = Math.max(0.1 * h + label * 1.55, cy - Hl / 2 - 20 * s), maxX = (port ? w * 0.9 : w) - pad;
    const sheetLab = sstep(0.4, 0.7, t) * (1 - sIn) + sstep(SH1 + 0.1, SH1 + 0.35, t) * (1 - hand);
    pill(C, AI_SHEET, clamp(fx - lwS / 2, pad, maxX - lwS), lampY, label, 'ai', clamp(sheetLab) * (t < HAND ? 1 : 0));
    pill(C, AI_MODEL, clamp(fx - lwM / 2, pad, maxX - lwM), lampY, label, 'ai', sstep(HAND, HAND + 0.3, t));
    // the walk and the light: drawn by code
    pill(C, CODE, pad, h * 0.7 - pad, label, 'code', sstep(CODE0, CODE0 + 0.35, t));
    // the plate is a picture made by AI on screen throughout: its own label, right, on the row under the sprite sheet's
    // strip in landscape, top right under the top bar in portrait, away from the lantern's pill and its light
    pill(C, AI, maxX - (C.font = `600 ${label}px ${FONT}`, C.measureText(AI).width + label * 1.1), port ? 0.105 * h + label * 1.55 : stripY + w / 16 + pad + label * 1.55, label, 'ai', 1);
  };

  let W = 0, H = 0;
  const render = (time, w, h) => {
    if (w !== W || h !== H) {
      W = w; H = h; renderer.setSize(w, h, false); ortho.right = w; ortho.bottom = -h; ortho.updateProjectionMatrix(); PU.uRes.value.set(w, h);
      for (const l of [under, ink]) { l.c.width = w; l.c.height = h; l.t.dispose(); put(l.m, w / 2, h / 2, w, h); }
      put(plate, w / 2, h / 2, w, h); makeBlur(w, h);
    }
    let T = clamp(time, 0, meta.seconds);
    if (reduced) T = T < SPAN[1] ? 6.3 : T < SPAN[2] ? SPAN[1] + 6.4 : SPAN[2] + 9.6;
    under.ctx.setTransform(1, 0, 0, 1, 0, 0); under.ctx.clearRect(0, 0, w, h); ink.ctx.setTransform(1, 0, 0, 1, 0, 0); ink.ctx.clearRect(0, 0, w, h);
    m3 = null;
    if (T < SPAN[1]) spanPlate(T, w, h); else if (T < SPAN[2]) spanIcons(T - SPAN[1], w, h); else spanLantern(T - SPAN[2], w, h);
    under.t.needsUpdate = true; ink.t.needsUpdate = true;
    renderer.setViewport(0, 0, w, h); renderer.clear(); renderer.render(back, ortho);
    if (m3) { renderer.setViewport(m3.vx, h - m3.vy - m3.V, m3.V, m3.V); renderer.clearDepth(); renderer.render(scene3, cam3); renderer.setViewport(0, 0, w, h); }
    renderer.render(front, ortho);
  };
  const dispose = () => {
    for (const x of trash) x.dispose();
    gltf.scene.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); for (const m of [].concat(o.material)) { for (const v of Object.values(m)) if (v && v.isTexture) v.dispose(); m.dispose(); } } });
    key.shadow.map?.dispose(); renderer.dispose();
  };
  return { render, dispose };
}
