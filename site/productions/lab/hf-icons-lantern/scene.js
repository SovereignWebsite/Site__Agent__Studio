// Beats 4 and 5 of the Higgsfield showreel: generated pieces, played by our code. 0 to 7 s: the six SR-04 vector icons
// are parsed from the SVG by this file (M, L, C and z become three.js shapes), traced stroke by stroke, filled, then lifted
// one by one onto a line where a token runs through them as a process. 7 to 19 s: one lantern three ways (the SR-10 still,
// the SR-10 sprite sheet walked across its panel, the SR-11 model turned under our lights), all driven by one t.
// Every frame is a pure function of t; every asset is loaded once in create(). Apache-2.0. By c.productions.
import { GLTFLoader } from '../hf-assets/vendor/GLTFLoader.js';

export const meta = {
  id: 'hf-icons-lantern',
  title: 'Pieces that code can play',
  beat: 'Beats 4 and 5: vector icons drawn and moved by our code, then one lantern made three ways (a picture, a sprite sheet and a 3D model), all played by one function of time.',
  seconds: 19,
  sources: [
    { title: 'Higgsfield ledger (higgsfield.c): SR-04, SR-10, SR-11', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' },
    { title: 'Capability map: three.js check', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield-showreel/features.json' },
  ],
};

const INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5', NAVY = '#0b1420';
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const MONO = 'ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", "DejaVu Sans Mono", monospace';
const STEPS = ['Brief', 'Treatment', 'Version', 'Critics', 'Sign-off', 'Recording'];
const PANELS = ['Picture', 'Sprite sheet', '3D model'];
const AI = 'Image made by AI';
const SPLIT = 7;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const mix = (a, b, u) => a + (b - a) * u;
const ease = (u) => { u = clamp(u); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
const rgba = (hex, a = 1) => [parseInt(hex.slice(1, 3), 16) / 255, parseInt(hex.slice(3, 5), 16) / 255, parseInt(hex.slice(5, 7), 16) / 255, a];

// The SVG's path data uses only absolute M, L, C and z; anything else would be a surprise, so it is refused loudly.
function parsePath(THREE, d) {
  const tok = d.match(/[MLCZz]|-?\d*\.?\d+(?:e-?\d+)?/g), s = new THREE.Shape(); let i = 0, cmd = '';
  const n = () => parseFloat(tok[i++]);
  while (i < tok.length) {
    if (/[MLCZz]/.test(tok[i])) cmd = tok[i++];
    if (cmd === 'M') { s.moveTo(n(), n()); cmd = 'L'; }
    else if (cmd === 'L') s.lineTo(n(), n());
    else if (cmd === 'C') s.bezierCurveTo(n(), n(), n(), n(), n(), n());
    else if (cmd === 'z' || cmd === 'Z') { s.closePath(); }
    else throw new Error(`unexpected path command ${cmd}`);
  }
  return s;
}

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.autoClear = false; renderer.setClearColor(NAVY, 1);
  const trash = []; const keep = (x) => { trash.push(x); return x; };
  const url = (f) => new URL(`../hf-assets/${f}`, import.meta.url).href;

  const texLoader = new THREE.TextureLoader();
  const [svgText, stillT, sheetT, gltf] = await Promise.all([
    fetch(url('sr04-icons.svg')).then((r) => r.text()),
    texLoader.loadAsync(url('sr10-lantern-source.webp')),
    texLoader.loadAsync(url('sr10-lantern-sprite-16x1.webp')),
    new GLTFLoader().loadAsync(url('sr11-lantern.glb')),
  ]);
  for (const x of [stillT, sheetT]) { keep(x); x.colorSpace = THREE.SRGBColorSpace; }
  const walkT = keep(sheetT.clone()); walkT.repeat.set(1 / 16, 1); walkT.minFilter = THREE.LinearFilter; walkT.generateMipmaps = false; walkT.needsUpdate = true;

  const ortho = new THREE.OrthographicCamera(0, 1280, 0, -720, -10, 10), flat = new THREE.Scene();
  const quad = keep(new THREE.PlaneGeometry(1, 1));
  const put = (m, x, y, w, h) => { m.position.set(x, -y, 0); m.scale.set(w, h, 1); };
  let order = 0; const add = (m, parent = flat) => { m.renderOrder = order++; parent.add(m); return m; };

  // Background: the house navy, a little lighter in the middle.
  const bgC = document.createElement('canvas'); bgC.width = bgC.height = 256;
  { const g = bgC.getContext('2d'), r = g.createRadialGradient(128, 118, 8, 128, 128, 182); r.addColorStop(0, '#163049'); r.addColorStop(0.55, '#12263a'); r.addColorStop(1, '#0b1420'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); }
  const bgT = keep(new THREE.CanvasTexture(bgC)); bgT.colorSpace = THREE.SRGBColorSpace;
  const bg = add(new THREE.Mesh(quad, keep(new THREE.MeshBasicMaterial({ map: bgT, depthTest: false, depthWrite: false }))));

  // A soft glow, for the token, the pen tip and the lantern's light on the ground.
  const glowC = document.createElement('canvas'); glowC.width = glowC.height = 128;
  { const g = glowC.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.3, 'rgba(255,255,255,0.35)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); }
  const glowT = keep(new THREE.CanvasTexture(glowC));
  const glow = (hex, parent) => add(new THREE.Mesh(quad, keep(new THREE.MeshBasicMaterial({ map: glowT, color: hex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false }))), parent);

  // Rounded boxes with a border, drawn by a signed distance so borders keep their width at any size.
  const boxMat = () => keep(new THREE.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false,
    uniforms: { uSize: { value: new THREE.Vector2(1, 1) }, uR: { value: 0 }, uBW: { value: 0 }, uA: { value: 1 }, uFill: { value: new THREE.Vector4(...rgba(NAVY)) }, uBorder: { value: new THREE.Vector4(...rgba(TEAL, 0)) } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `precision highp float; varying vec2 vUv; uniform vec2 uSize; uniform float uR, uBW, uA; uniform vec4 uFill, uBorder;
      void main(){ vec2 p=(vUv-0.5)*uSize; vec2 q=abs(p)-(uSize*0.5-vec2(uR)); float d=length(max(q,0.0))+min(max(q.x,q.y),0.0)-uR;
        float inside=1.0-smoothstep(-0.6,0.6,d); float b=uBW>0.0?smoothstep(-uBW-0.6,-uBW+0.6,d):0.0; float ba=b*uBorder.a;
        float a=ba+uFill.a*(1.0-ba); vec3 c=(uBorder.rgb*ba+uFill.rgb*uFill.a*(1.0-ba))/max(a,1e-4);
        gl_FragColor=vec4(c,a*inside*uA); }`,
  }));
  const box = (parent) => {
    const m = add(new THREE.Mesh(quad, boxMat()), parent), u = m.material.uniforms;
    return { m, u, set(x, y, w, h, { r = 0, bw = 0, fill = NAVY, fa = 1, border = TEAL, ba = 0, a = 1 } = {}) {
      put(m, x, y, Math.max(w, 0.001), Math.max(h, 0.001)); u.uSize.value.set(Math.max(w, 0.001), Math.max(h, 0.001)); u.uR.value = Math.min(r, w / 2, h / 2); u.uBW.value = bw; u.uA.value = a;
      u.uFill.value.set(...rgba(fill, fa)); u.uBorder.value.set(...rgba(border, ba)); m.visible = a > 0.002;
    } };
  };

  // Words, drawn once each by the page into small textures. A pill is the "Image made by AI" label.
  const text = (str, { size, weight = 600, color = INK, font = FONT, pill = false }, parent) => {
    const SS = 2, c = document.createElement('canvas'), g = c.getContext('2d'), f = `${weight} ${size}px ${font}`; g.font = f;
    const tw = Math.ceil(g.measureText(str).width), px = pill ? Math.round(size * 0.5) : 4, py = pill ? Math.round(size * 0.28) : 2;
    const W = tw + px * 2, H = Math.ceil(size * 1.25) + py * 2; c.width = W * SS; c.height = H * SS; g.scale(SS, SS);
    if (pill) { g.beginPath(); g.roundRect(1, 1, W - 2, H - 2, H / 2 - 1); g.fillStyle = 'rgba(11,20,32,0.9)'; g.fill(); g.lineWidth = 1.5; g.strokeStyle = 'rgba(95,208,197,0.85)'; g.stroke(); }
    g.font = f; g.fillStyle = color; g.textBaseline = 'middle'; g.fillText(str, px, H / 2 + size * 0.05);
    const t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
    const m = add(new THREE.Mesh(quad, keep(new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false }))), parent);
    return { m, w: W, h: H, at(x, y, a = 1, align = 'center') { put(m, align === 'left' ? x + W / 2 : align === 'right' ? x - W / 2 : x, y, W, H); m.material.opacity = a; m.visible = a > 0.002; } };
  };

  // ---------- Beat 4: the icons ----------
  const g4 = new THREE.Group(); flat.add(g4);
  const paths = [...svgText.matchAll(/<path[^>]*fill="([^"]+)"[^>]*d="([^"]+)"/g)].map((m) => ({ fill: m[1], d: m[2] })).slice(1); // [0] is the SVG's own navy page
  for (const p of paths) {
    const nums = p.d.match(/-?\d*\.?\d+/g).map(Number), xs = nums.filter((_, k) => k % 2 === 0), ys = nums.filter((_, k) => k % 2 === 1);
    p.x0 = Math.min(...xs); p.x1 = Math.max(...xs); p.y0 = Math.min(...ys); p.y1 = Math.max(...ys); p.cx = (p.x0 + p.x1) / 2;
  }
  // Group paths into icons by where they sit along the sheet, keeping the SVG's paint order inside each icon.
  const xsSorted = paths.map((p) => p.cx).sort((a, b) => a - b), cuts = [];
  for (let k = 1; k < xsSorted.length; k++) if (xsSorted[k] - xsSorted[k - 1] > 90) cuts.push((xsSorted[k] + xsSorted[k - 1]) / 2);
  const iconOf = (p) => cuts.filter((c) => p.cx > c).length;
  if (cuts.length !== 5) throw new Error(`expected six icons in sr04-icons.svg, found ${cuts.length + 1}`);

  const ribbonMat = (col) => keep(new THREE.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false,
    uniforms: { uP: { value: 0 }, uA: { value: 1 }, uC: { value: new THREE.Vector3(...rgba(col).slice(0, 3)) } },
    vertexShader: 'attribute float aS; varying float vS; void main(){ vS=aS; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `precision highp float; varying float vS; uniform float uP, uA; uniform vec3 uC;
      void main(){ if(vS>uP) discard; float head=1.0-smoothstep(0.0,0.05,uP-vS); gl_FragColor=vec4(mix(uC,vec3(1.0,0.97,0.9),head*0.75),uA); }`,
  }));
  const icons = [];
  for (let k = 0; k < 6; k++) {
    const own = paths.filter((p) => iconOf(p) === k), grp = new THREE.Object3D(); // not a Group, so its children keep their own draw order
    const x0 = Math.min(...own.map((p) => p.x0)), x1 = Math.max(...own.map((p) => p.x1)), y0 = Math.min(...own.map((p) => p.y0)), y1 = Math.max(...own.map((p) => p.y1));
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, size = Math.max(x1 - x0, y1 - y0);
    const accent = own.map((p) => '#' + new THREE.Color().setStyle(p.fill).getHexString()).find((h) => h !== NAVY) || TEAL;
    const parts = []; let total = 0;
    for (const p of own) {
      const shape = parsePath(THREE, p.d), hex = '#' + new THREE.Color().setStyle(p.fill).getHexString();
      const fillGeo = keep(new THREE.ShapeGeometry(shape, 14)); fillGeo.translate(-cx, -cy, 0);
      const fill = add(new THREE.Mesh(fillGeo, keep(new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: 0, side: THREE.DoubleSide, depthTest: false, depthWrite: false }))), grp);
      // The outline as a ribbon with its arc length along it, so the shader can reveal it from the start to any point.
      const pts = shape.getPoints(14).map((v) => new THREE.Vector2(v.x - cx, v.y - cy)); if (pts[0].distanceTo(pts[pts.length - 1]) > 0.01) pts.push(pts[0].clone());
      const n = pts.length, cum = [0]; for (let j = 1; j < n; j++) cum.push(cum[j - 1] + pts[j].distanceTo(pts[j - 1]));
      const len = cum[n - 1] || 1, hw = 4.2, pos = new Float32Array(n * 6), arc = new Float32Array(n * 2), idx = [];
      for (let j = 0; j < n; j++) {
        const a = pts[Math.max(0, j - 1)], b = pts[Math.min(n - 1, j + 1)], tx = b.x - a.x, ty = b.y - a.y, tl = Math.hypot(tx, ty) || 1, nx = -ty / tl * hw, ny = tx / tl * hw;
        pos.set([pts[j].x + nx, pts[j].y + ny, 0, pts[j].x - nx, pts[j].y - ny, 0], j * 6); arc[j * 2] = arc[j * 2 + 1] = cum[j] / len;
        if (j < n - 1) idx.push(j * 2, j * 2 + 1, j * 2 + 2, j * 2 + 1, j * 2 + 3, j * 2 + 2);
      }
      const rg = keep(new THREE.BufferGeometry()); rg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); rg.setAttribute('aS', new THREE.BufferAttribute(arc, 1)); rg.setIndex(idx);
      const rib = add(new THREE.Mesh(rg, ribbonMat(hex === NAVY ? INK : hex)), grp);
      parts.push({ fill, rib, pts, cum, len, a: 0, b: 0 }); total += Math.max(len, 260);
    }
    icons.push({ grp, size, parts, total, tile: null, label: null, pen: null });
  }
  // Each icon is traced in 1.3 s, its paths one after another in paint order, each given time by its length.
  const T_DRAW = 1.3, drawStart = (k) => 0.15 + 0.3 * k;
  for (const [k, ic] of icons.entries()) { let acc = drawStart(k); for (const p of ic.parts) { p.a = acc; acc += T_DRAW * Math.max(p.len, 260) / ic.total; p.b = acc; } }

  const line = box(g4), lineLit = box(g4);
  // Each icon is drawn just after its own tile.
  for (const ic of icons) { ic.tile = box(g4); g4.add(ic.grp); ic.grp.children.forEach((c) => { c.renderOrder = order++; }); ic.pen = glow(AMBER, g4); }
  const token = glow(AMBER, g4), tokenDot = box(g4);
  const stepLabels = STEPS.map((s) => text(s, { size: 30, weight: 600 }, g4));
  const stepLabelsP = STEPS.map((s) => text(s, { size: 36, weight: 600 }, g4));
  const ai4 = text(AI, { size: 24, weight: 500, pill: true }, g4);

  // Where things sit, for the two shapes of screen.
  const lay4 = (portrait) => portrait
    ? { gridT: 220, grid: (k) => [360 + (k % 2 ? 165 : -165), 215 + Math.floor(k / 2) * 260], rowT: 118, row: (k) => [190, 150 + k * 158], pillA: [85, 75], pillB: [131, 58] }
    : { gridT: 190, grid: (k) => [640 + ((k % 3) - 1) * 250, 205 + Math.floor(k / 3) * 240], rowT: 140, row: (k) => [152 + k * 195, 310], pillA: [295, 82], pillB: [82, 206] };
  const hopStart = (k) => 3.3 + 0.2 * k, HOP = 0.75, TOK0 = 5.0, TOK1 = 6.5, reach = (k) => TOK0 + (TOK1 - TOK0) * k / 5;

  const drawBeat4 = (t, portrait) => {
    const L = lay4(portrait), [r0x, r0y] = L.row(0), [r5x, r5y] = L.row(5);
    // The line, drawn in from the first step to the last, then lit amber behind the token.
    const lu = ease(sstep(3.0, 3.7, t)), tp = clamp((t - TOK0) / (TOK1 - TOK0));
    if (portrait) {
      const len = r5y - r0y; line.set(r0x, r0y + len * lu / 2, 4, len * lu, { fill: TEAL, fa: 0.5 });
      lineLit.set(r0x, r0y + len * tp / 2, 4, len * tp, { fill: AMBER, fa: 0.95, a: tp > 0 ? 1 : 0 });
    } else {
      const len = r5x - r0x; line.set(r0x + len * lu / 2, r0y, len * lu, 4, { fill: TEAL, fa: 0.5 });
      lineLit.set(r0x + len * tp / 2, r0y, len * tp, 4, { fill: AMBER, fa: 0.95, a: tp > 0 ? 1 : 0 });
    }
    const tokOn = sstep(TOK0 - 0.15, TOK0, t) * (1 - sstep(TOK1 + 0.05, TOK1 + 0.35, t)), tx = mix(r0x, r5x, tp), ty = mix(r0y, r5y, tp);
    token.material.opacity = 0.9 * tokOn; put(token, tx, ty, 90, 90); tokenDot.set(tx, ty, 18, 18, { r: 9, fill: AMBER, a: tokOn });

    for (const [k, ic] of icons.entries()) {
      const [ax, ay] = L.grid(k), [bx, by] = L.row(k), u = ease((t - hopStart(k)) / HOP), lift = Math.sin(Math.PI * u) * (portrait ? 46 : 70);
      const x = mix(ax, bx, u) + (portrait ? -lift * 0.6 : 0), y = mix(ay, by, u) - lift, T = mix(L.gridT, L.rowT, u);
      const hit = Math.exp(-Math.pow((t - reach(k)) / 0.13, 2)), done = sstep(reach(k) - 0.05, reach(k) + 0.2, t), drawn = 0.45 + 0.55 * sstep(drawStart(k) - 0.2, drawStart(k), t); // the six empty tiles wait from the first frame
      const pulse = 1 + 0.12 * hit;
      ic.tile.set(x, y, T * pulse, T * pulse, { r: T * 0.16, bw: 2.5, fill: NAVY, border: done > 0 ? AMBER : TEAL, ba: done > 0 ? 0.5 + 0.5 * done : 0.45, a: drawn });
      const s = T * 0.66 / ic.size * pulse; ic.grp.position.set(x, -y, 0); ic.grp.scale.set(s, -s, 1); ic.grp.rotation.z = (portrait ? -0.12 : 0.14) * Math.sin(Math.PI * u);
      let penOn = 0;
      for (const p of ic.parts) {
        const pr = clamp((t - p.a) / (p.b - p.a));
        p.rib.material.uniforms.uP.value = pr; p.rib.material.uniforms.uA.value = 1 - sstep(p.b + 0.2, p.b + 0.6, t); p.rib.visible = pr > 0 && t < p.b + 0.6;
        p.fill.material.opacity = sstep(p.b - 0.05, p.b + 0.3, t);
        if (pr > 0 && pr < 1) {
          // The pen tip: the point the outline has reached, carried through the icon's own transform.
          const target = pr * p.len; let j = 1; while (j < p.cum.length - 1 && p.cum[j] < target) j++;
          const f = (target - p.cum[j - 1]) / ((p.cum[j] - p.cum[j - 1]) || 1), px = mix(p.pts[j - 1].x, p.pts[j].x, f), py = mix(p.pts[j - 1].y, p.pts[j].y, f);
          const v = new THREE.Vector3(px, py, 0).applyMatrix4(ic.grp.updateMatrix() || ic.grp.matrix); put(ic.pen, v.x, -v.y, 46, 46); penOn = 1;
        }
      }
      ic.pen.material.opacity = 0.85 * penOn; ic.pen.visible = penOn > 0;
      const la = sstep(hopStart(k) + HOP - 0.15, hopStart(k) + HOP + 0.25, t), lc = portrait ? stepLabelsP[k] : stepLabels[k], lo = portrait ? stepLabels[k] : stepLabelsP[k];
      if (portrait) lc.at(bx + L.rowT / 2 + 30, by, la, 'left'); else lc.at(bx, by + L.rowT / 2 + 34, la);
      lo.at(0, 0, 0);
    }
    const pu = ease(sstep(3.3, 4.3, t)), pa = 1;
    ai4.at(mix(L.pillA[0], L.pillB[0], pu), mix(L.pillA[1], L.pillB[1], pu), pa, 'left');
  };

  // ---------- Beat 5: one lantern, three ways ----------
  const g5 = new THREE.Group(); flat.add(g5);
  const panels = PANELS.map((c) => ({ box: box(g5), caption: text(c, { size: 30, weight: 600 }, g5) }));
  const still = add(new THREE.Mesh(quad, keep(new THREE.MeshBasicMaterial({ map: stillT, transparent: true, depthTest: false, depthWrite: false }))), g5);
  const ground = box(g5), walkGlow = glow(AMBER, g5);
  const walker = add(new THREE.Mesh(quad, keep(new THREE.MeshBasicMaterial({ map: walkT, transparent: true, depthTest: false, depthWrite: false }))), g5);
  const strip = add(new THREE.Mesh(quad, keep(new THREE.MeshBasicMaterial({ map: sheetT, transparent: true, depthTest: false, depthWrite: false }))), g5);
  const stripBack = box(g5), cursor = box(g5);
  g5.remove(stripBack.m); g5.add(stripBack.m); stripBack.m.renderOrder = strip.renderOrder - 0.5;
  const floorGlow = glow(AMBER, g5);
  const pills5 = PANELS.map(() => text(AI, { size: 24, weight: 500, pill: true }, g5));
  const code = text('render(t)', { size: 38, weight: 600, color: AMBER, font: MONO }, g5);
  const wires = [0, 1, 2].map(() => [box(g5), box(g5), box(g5)]), sparks = [0, 1, 2].map(() => glow(AMBER, g5));

  // The model: one textured mesh, centred and scaled by its bounding box to a unit cube.
  const scene3 = new THREE.Scene(), cam3 = new THREE.PerspectiveCamera(28, 1, 0.05, 50), pivot = new THREE.Group(), spin = new THREE.Group();
  let tris = 0, meshes = 0;
  gltf.scene.traverse((o) => { if (o.isMesh) { meshes++; tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; } });
  const bb = new THREE.Box3().setFromObject(gltf.scene), bs = bb.getSize(new THREE.Vector3()), bc = bb.getCenter(new THREE.Vector3());
  const modelMats = []; gltf.scene.traverse((o) => { if (o.isMesh) for (const m of [].concat(o.material)) { m.transparent = true; modelMats.push(m); } });
  gltf.scene.position.sub(bc); spin.add(gltf.scene); pivot.add(spin); pivot.scale.setScalar(1 / Math.max(bs.x, bs.y, bs.z)); scene3.add(pivot);
  const modelCheck = { meshes, triangles: Math.round(tris), size: bs.toArray().map((v) => +v.toFixed(3)) };
  console.info('hf-icons-lantern: model check', JSON.stringify(modelCheck));
  const key = new THREE.DirectionalLight(AMBER, 3.2); key.position.set(-2.2, 2.4, 3.0);
  const fillL = new THREE.DirectionalLight(TEAL, 2.2); fillL.position.set(2.6, 0.9, -2.2); // a teal rim from behind, so it edges the amber rather than mixing with it
  const hemi = new THREE.HemisphereLight('#2a4866', '#0b1420', 0.9);
  scene3.add(key, fillL, hemi);

  const lay5 = (portrait) => [0, 1, 2].map((i) => {
    // A header row carries the label, so it never sits on the moving pieces; in portrait the caption shares that row.
    const p = portrait ? { x: 40, y: 30 + i * 312, w: 640, h: 296 } : { x: 640 + (i - 1) * 412 - 195, y: 36, w: 390, h: 470 };
    p.pic = portrait ? { x: p.x + 10, y: p.y + 62, w: p.w - 20, h: p.h - 72 } : { x: p.x + 10, y: p.y + 66, w: p.w - 20, h: p.h - 128 };
    p.capY = portrait ? p.y + 32 : p.y + p.h - 32; p.pillY = p.y + 32; return p;
  });
  let pic3 = null, show3 = 0;

  const drawBeat5 = (t, portrait, W, H) => {
    const u = t - SPLIT, P = lay5(portrait);
    const codeOn = sstep(16.0, 16.5, t), wireU = ease(sstep(16.2, 16.9, t)), cx = W / 2, cy = portrait ? 990 : 566;
    for (const [i, p] of P.entries()) {
      const a = 0.45 + 0.55 * sstep(0.1 * i, 0.1 * i + 0.45, u), dy = (1 - a) * 30, pic = { ...p.pic, y: p.pic.y + dy };
      // Each panel flashes amber when the signal from render(t) arrives.
      const arrive = t > 16.9 ? Math.pow(0.5 + 0.5 * Math.cos(2 * Math.PI * ((t - 16.9) / 1.0 - 0.0)), 6) : 0;
      panels[i].box.set(p.x + p.w / 2, p.y + p.h / 2 + dy, p.w, p.h, { r: 16, bw: 2, fill: NAVY, fa: 0.92, border: arrive > 0.05 ? AMBER : TEAL, ba: 0.45 + 0.5 * arrive * codeOn, a });
      if (portrait) { panels[i].caption.at(p.x + 14, p.capY + dy, a, 'left'); pills5[i].at(p.x + p.w - 14, p.pillY + dy, a, 'right'); }
      else { panels[i].caption.at(p.x + p.w / 2, p.capY + dy, a); pills5[i].at(p.x + 12, p.pillY + dy, a, 'left'); }
      if (i === 0) {
        const s = Math.min(pic.w, pic.h); put(still, pic.x + pic.w / 2, pic.y + pic.h / 2, s, s); still.material.opacity = a; still.visible = a > 0;
      } else if (i === 1) {
        // The sheet itself along the foot of the panel, with the frame the code picked boxed in amber.
        const cell = pic.w / 16, sy = pic.y + pic.h - cell / 2 - 4, frame = Math.floor(t * 10) % 16;
        put(strip, pic.x + pic.w / 2, sy, pic.w, cell); strip.material.opacity = a; strip.visible = a > 0;
        stripBack.set(pic.x + pic.w / 2, sy, pic.w, cell, { fill: '#1b3550', fa: 1, a });
        cursor.set(pic.x + (frame + 0.5) * cell, sy, cell + 2, cell + 6, { r: 3, bw: 2.5, fa: 0, ba: 1, border: AMBER, a });
        // The walk: frame = floor(t * 10) mod 16; where it stands is a function of t, back and forth across the panel.
        const top = pic.y + 4, bottom = sy - cell / 2 - 8, S = Math.min(bottom - top, 230), x0 = pic.x + S * 0.42, x1 = pic.x + pic.w - S * 0.42;
        const speed = 95, period = 2 * (x1 - x0) / speed, ph = ((t - SPLIT) / period + 0.15) % 1, goingRight = ph < 0.5, x = goingRight ? mix(x0, x1, ph * 2) : mix(x1, x0, ph * 2 - 1), yy = bottom - S / 2;
        walkT.offset.set(frame / 16, 0);
        put(walker, x, yy, goingRight ? S : -S, S); walker.material.opacity = a; walker.visible = a > 0;
        ground.set(pic.x + pic.w / 2, bottom - S * 0.03, pic.w - 24, 2, { fill: TEAL, fa: 0.4, a });
        walkGlow.material.opacity = 0.42 * a; put(walkGlow, x, bottom - S * 0.03, S * 1.7, S * 0.5);
      } else {
        pic3 = pic; show3 = a;
        floorGlow.material.opacity = 0.32 * a; put(floorGlow, pic.x + pic.w / 2, pic.y + pic.h * 0.86, pic.h * 1.1, pic.h * 0.22);
      }
      // A wire from render(t) to this panel, and a spark running up it once a second.
      const tw = code.w, pts = portrait
        ? [[cx - tw / 2 - 6, cy], [20, cy], [20, p.y + p.h / 2], [p.x, p.y + p.h / 2]]
        : [[cx, cy - code.h / 2 + 2], [cx, cy - 34], [p.x + p.w / 2, cy - 34], [p.x + p.w / 2, p.y + p.h]];
      const seg = pts.slice(1).map((q, k) => Math.hypot(q[0] - pts[k][0], q[1] - pts[k][1])), tot = seg.reduce((s1, s2) => s1 + s2, 0);
      let left = tot * wireU, sp = tot * (((t - 16.9) % 1 + 1) % 1), spx = pts[0][0], spy = pts[0][1];
      for (let k = 0; k < 3; k++) {
        const [ax, ay] = pts[k], [bx, by] = pts[k + 1], f = clamp(left / (seg[k] || 1)), ex = mix(ax, bx, f), ey = mix(ay, by, f);
        wires[i][k].set((ax + ex) / 2, (ay + ey) / 2, Math.abs(ex - ax) + 3, Math.abs(ey - ay) + 3, { fill: AMBER, fa: 0.75, a: seg[k] > 0.5 && f > 0 ? codeOn : 0 });
        left -= seg[k];
        if (sp >= 0 && sp <= seg[k]) { const g = sp / (seg[k] || 1); spx = mix(ax, bx, g); spy = mix(ay, by, g); } sp -= seg[k];
      }
      const sparkOn = t > 16.9 ? codeOn : 0; sparks[i].material.opacity = sparkOn; sparks[i].visible = sparkOn > 0; put(sparks[i], spx, spy, 34, 34);
    }
    code.at(cx, cy, codeOn);
  };

  let cw = 0, ch = 0;
  const render = (time, w, h) => {
    if (w !== cw || h !== ch) { cw = w; ch = h; renderer.setSize(w, h, false); ortho.right = w; ortho.bottom = -h; ortho.updateProjectionMatrix(); }
    let t = clamp(time, 0, meta.seconds); if (reduced) t = t < SPLIT ? 6.9 : 18.6;
    const portrait = h > w; put(bg, w / 2, h / 2, w, h);
    const four = t < SPLIT; g4.visible = four; g5.visible = !four; show3 = 0;
    if (four) drawBeat4(t, portrait); else drawBeat5(t, portrait, w, h);
    renderer.setViewport(0, 0, w, h); renderer.clear(); renderer.render(flat, ortho);
    if (!four && show3 > 0 && pic3) {
      // The model, in its own viewport inside the third panel: turning by t, under an amber key and a teal fill.
      const p = pic3, vx = Math.round(p.x), vy = Math.round(h - p.y - p.h), vw = Math.round(p.w), vh = Math.round(p.h);
      cam3.aspect = vw / vh; cam3.position.set(0, 0.14, 1.0 / (2 * Math.tan(cam3.fov * Math.PI / 360)) + 0.4); cam3.lookAt(0, 0, 0); cam3.updateProjectionMatrix();
      spin.rotation.y = 0.5 + (t - SPLIT) * 0.55;
      // The key swings slowly round the front as t runs: where the light comes from is the code's choice too.
      const ka = -0.75 + 0.5 * Math.sin((t - SPLIT) * 0.45); key.position.set(Math.sin(ka) * 3.6, 2.4, Math.cos(ka) * 3.6); pivot.scale.setScalar(mix(0.9, 1, ease(show3)) / Math.max(bs.x, bs.y, bs.z)); for (const m of modelMats) m.opacity = show3;
      renderer.setScissorTest(true); renderer.setScissor(vx, vy, vw, vh); renderer.setViewport(vx, vy, vw, vh);
      renderer.clearDepth(); renderer.render(scene3, cam3); renderer.setScissorTest(false); renderer.setViewport(0, 0, w, h);
    }
  };
  const dispose = () => {
    for (const x of trash) x.dispose();
    gltf.scene.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); for (const m of [].concat(o.material)) { for (const v of Object.values(m)) if (v && v.isTexture) v.dispose(); m.dispose(); } } });
    renderer.dispose();
  };
  return { render, dispose, modelCheck };
}
