// The cover and the turn of not-an-ai-video. Frame 0 (held 0.6 s) is the whole claim in one still: one of our most
// "AI-looking" frames (the real Snowbird scene, ../snowbird-page/scene.js, rendered by its own code into a canvas made
// here, at second 6.6) with a band peeled back to paper, where the same frame shows as its true wireframe: Snowbird's own
// scene, captured from its own create() and drawn a second time from its own camera with a wireframe material. Along its
// bottom edge, three real lines of Snowbird's code (read from its create function's source, so they cannot drift).
// From 0.6 s the peel spreads across the picture (the meshes: the renderer line); the seventeen lights' real positions
// appear (the LIGHTS line), then their real trails (the TRAIL line); the gloss returns over it; a tablet closes round it.
// Nothing in the picture is drawn by hand: every line and point comes from Snowbird's captured scene at second 6.6.
// render(t) is a pure function of t. A lab scene component (see ../harness.js). Apache-2.0. By c.productions-notai.
import { C, FONT, MONO } from '../notai-style/tokens.js';

export const meta = {
  id: 'notai-cover',
  title: 'Cover: not one frame is an AI image',
  beat: 'The cover and the turn: a glossy night scene with a band peeled back to its true wireframe and the code that draws it; the peel spreads, the lights and trails appear line by line, the gloss returns, inside a tablet.',
  seconds: 12,
  sources: [
    { title: 'This scene\'s own code', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/lab/notai-cover/scene.js' },
    { title: 'The picture, its geometry and its code: lab/snowbird-page/scene.js', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/lab/snowbird-page/scene.js' },
  ],
};

// headlines: the default, and the panel's alternatives (?h=2, ?h=3); [line, word] is the accent on the amber marker
const HEADS = {
  1: { lines: ['Not one frame', 'is an AI image.'], accent: [0, 'Not'] },
  2: { lines: ['Every pixel', 'here is code.'], accent: [1, 'code'] },
  3: { lines: ['Not one frame', 'was generated.'], accent: [0, 'Not'] },
};

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k;
const win = (t, a, b) => clamp((t - a) / (b - a)), ease = (v) => { v = clamp(v); return v * v * v * (v * (v * 6 - 15) + 10); };
const step = (t) => Math.floor(t * 12 + 1e-6) / 12; // drawn elements advance at 12 frames a second
const TAU = Math.PI * 2;

// ---- the Snowbird frame: which second, at what size, how much empty sky is cropped, and its code lines ----
const SNOW_T = 6.6, IW = 1152, IH = 960; // second 6.6: the lights ring the lodge, no words on screen (each layout crops its own sky)
const WW = 720, WH = 600; // the wireframe pass is rendered smaller, so its 1 px lines stay dark when shown at about 600 px
const PICK = [/^for \(let i = 0; i < LIGHTS; i\+\+\) \{$/, /^for \(let k = 0; k < TRAIL; k\+\+\) \{$/, /^renderer\.render\(scene, camera\);$/];
const LIT = 0; // the amber line: the loop that places the lights

// a copy of THREE whose Scene, PerspectiveCamera, WebGLRenderer and Points remember what Snowbird makes with them
function capturing(THREE, got) {
  const T = Object.create(null); for (const k of Object.keys(THREE)) T[k] = THREE[k];
  T.Scene = class extends THREE.Scene { constructor(...a) { super(...a); got.scene = this; } };
  T.PerspectiveCamera = class extends THREE.PerspectiveCamera { constructor(...a) { super(...a); got.camera = this; } };
  T.WebGLRenderer = class extends THREE.WebGLRenderer { constructor(...a) { super(...a); got.renderer = this; } };
  T.Points = class extends THREE.Points { constructor(...a) { super(...a); got.points.push(this); } };
  return T;
}

// ---- layouts in frame px at the primary sizes (720x1280, 1280x720); everything is scaled to the canvas ----
// pic: the picture (Snowbird's frame with its top `crop` px of sky cropped, at the same scale both ways); the code is a band
// along its bottom edge on the cover, then a panel under it (portrait) or beside it (landscape). In portrait the picture is
// shorter (more sky cropped) so picture and code end by y 820, clear of the player's label and captions (below about 830);
// lift (design px) raises the group on screen while the camera is on it, for the same reason; yBy: when the camera's
// vertical move ends (in portrait with the code panel's slide, so the panel never dips below 830 on the way)
const LAYOUT = {
  P: { W: 720, H: 1280, head: { x: 60, base: 318, lh: 80, size: 64, maxW: 600 }, pic: { x: 60, y: 444, w: 600, h: 376 }, crop: 238, build: 1.12, lift: 146, yBy: 2.0, end: 1.0, endUp: 199, side: false },
  L: { W: 1280, H: 720, head: { x: 72, base: 322, lh: 92, size: 80, maxW: 480 }, pic: { x: 620, y: 140, w: 600, h: 410 }, crop: 173, build: 0.98, lift: 0, yBy: 2.6, end: 0.86, endUp: 86, side: true },
};
const SOURCES = 'sources: studio.agents.sovereignweb.site/productions/not-an-ai-video', SRC_FS = 24; // under the tablet, from 9.8 s
const FS = 28, BAND = [136, 40], PANEL = [196, 54], TAB = 30;
const T = { go: 0.6, peel: [0.6, 2.6], slide: [1.0, 2.0], lights: [2.6, 4.2], trails: [4.2, 6.4], gloss: [6.6, 8.4], tablet: [8.4, 9.6] };

export async function create({ canvas, THREE, reduced }) {
  const hk = new URLSearchParams(location.search).get('h'), HEAD = HEADS[hk] || HEADS[1];
  // Snowbird, made by its own create() with a capturing THREE, rendered by its own render() at second 6.6
  const snowMod = await import('../snowbird-page/scene.js'), got = { points: [] }, sc = document.createElement('canvas'); sc.width = IW; sc.height = IH;
  const snow = await snowMod.create({ canvas: sc, THREE: capturing(THREE, got), reduced: false });
  const copy = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(sc, 0, 0, w, h); return c; };
  snow.render(SNOW_T, IW, IH); const gloss = copy(IW, IH);
  // the lights and their trails: the glow points' own positions (heads have alpha 1, trails fade), projected by its camera
  const lights = [];
  const glow = got.points.find((p) => p.geometry.getAttribute('aCol') && p.geometry.getAttribute('aSize'));
  if (glow && got.camera) {
    const pos = glow.geometry.getAttribute('position'), col = glow.geometry.getAttribute('aCol'), v = new THREE.Vector3(); glow.updateMatrixWorld(true);
    const px = (i) => { v.fromBufferAttribute(pos, i).applyMatrix4(glow.matrixWorld).project(got.camera); return [(v.x + 1) / 2 * IW, (1 - v.y) / 2 * IH]; };
    for (let i = 0; i < pos.count - 2; i++) {
      const a = col.getW(i);
      if (a === 1) lights.push({ head: px(i), trail: [px(i)] });
      else if (lights.length && a > 0.04) lights[lights.length - 1].trail.push(px(i));
    }
  }
  // the true wireframe: the same scene from the same camera, hidden lines removed by a paper-coloured depth pass first;
  // the sky dome, the stars, the snow and the glow points are left out (they are not meshes), then everything is restored
  let wire = null;
  if (got.scene && got.camera && got.renderer) {
    snow.render(SNOW_T, WW, WH);
    const r = got.renderer, s = got.scene, hidden = [];
    s.traverse((o) => { if ((o.isPoints || o.isSprite || (o.isMesh && o.geometry.type === 'SphereGeometry')) && o.visible) { o.visible = false; hidden.push(o); } });
    const fill = new THREE.MeshBasicMaterial({ color: C.ground, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
    const lines = new THREE.MeshBasicMaterial({ color: C.ink, wireframe: true, side: THREE.DoubleSide });
    const cc = new THREE.Color(), ca = r.getClearAlpha(); r.getClearColor(cc); const auto = r.autoClear, over = s.overrideMaterial;
    r.setClearColor(C.ground, 1); s.overrideMaterial = fill; r.render(s, got.camera);
    r.autoClear = false; s.overrideMaterial = lines; r.render(s, got.camera);
    r.autoClear = auto; s.overrideMaterial = over; r.setClearColor(cc, ca); for (const o of hidden) o.visible = true;
    fill.dispose(); lines.dispose(); wire = copy(WW, WH);
  }
  snow.dispose();
  const src = snowMod.create.toString().split('\n').map((s) => s.trim()), CODE = PICK.map((re) => src.find((s) => re.test(s)) || '');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false }); renderer.setPixelRatio(1);
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const pane = document.createElement('canvas'), x = pane.getContext('2d');
  const mat = new THREE.MeshBasicMaterial({ toneMapped: false }), geo = new THREE.PlaneGeometry(2, 2); scene.add(new THREE.Mesh(geo, mat));
  let tex = null, size = '';

  const rrPoly = (x0, y0, w, h, r) => { // a rounded rectangle from top centre, clockwise, with the bottom centre at index 27
    const p = [[x0 + w / 2, y0]], c = (cx, cy, a0) => { for (let i = 0; i <= 12; i++) { const a = a0 + i / 12 * Math.PI / 2; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } };
    c(x0 + w - r, y0 + r, -Math.PI / 2); c(x0 + w - r, y0 + h - r, 0); p.push([x0 + w / 2, y0 + h]); c(x0 + r, y0 + h - r, Math.PI / 2); c(x0 + r, y0 + r, Math.PI); p.push([x0 + w / 2, y0]); return p;
  };
  const strokeTo = (p, k) => { // the first k (0 to 1) of a polyline
    let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    let left = k * L; x.beginPath(); x.moveTo(p[0][0], p[0][1]);
    for (let i = 1; i < p.length && left > 0; i++) { const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]), f = Math.min(1, left / d); x.lineTo(lerp(p[i - 1][0], p[i][0], f), lerp(p[i - 1][1], p[i][1], f)); left -= d; }
    x.stroke();
  };
  const poly = (pts) => { x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); };

  function render(time, w, h) {
    const t = reduced ? 0 : clamp(time, 0, meta.seconds), tq = reduced ? 0 : step(t), P = h > w, Lo = P ? LAYOUT.P : LAYOUT.L, S = w / Lo.W, pic = Lo.pic, CROP = Lo.crop;
    if (`${w}x${h}` !== size) {
      size = `${w}x${h}`; pane.width = w; pane.height = h; renderer.setSize(w, h, false);
      if (tex) tex.dispose(); tex = new THREE.CanvasTexture(pane); tex.colorSpace = THREE.SRGBColorSpace; tex.generateMipmaps = false;
      tex.minFilter = tex.magFilter = THREE.NearestFilter; mat.map = tex; mat.needsUpdate = true;
    }
    // the code: a band inside the picture's bottom edge on the cover; it slides out as a panel under or beside the picture
    const d = ease(win(t, ...T.slide)), bandH = lerp(BAND[0], PANEL[0], d), lh = lerp(BAND[1], PANEL[1], d);
    const panel = Lo.side ? [pic.x - 14 - pic.w, pic.y + (pic.h - PANEL[0]) / 2] : [pic.x, pic.y + pic.h + 14];
    const codeX = lerp(pic.x, panel[0], d), codeY = lerp(pic.y + pic.h - BAND[0], panel[1], d);
    const bx0 = Math.min(pic.x, panel[0]), bx1 = pic.x + pic.w, by0 = pic.y, by1 = Math.max(pic.y + pic.h, panel[1] + PANEL[0]); // picture and code together
    // camera: from the cover onto picture and code, then out as the tablet closes
    const a = ease(win(t, T.go, 2.6)), c = ease(win(t, 8.0, 9.4));
    const ay = ease(win(t, T.go, Lo.yBy)), zd = lerp(lerp(1, Lo.build, a), Lo.end, c), z = zd * S, cx = lerp(Lo.W / 2, (bx0 + bx1) / 2, a);
    const cy = lerp(Lo.H / 2, (by0 + by1) / 2, ay) + ay * (1 - c) * Lo.lift / zd + c * Lo.endUp / Lo.end; // the turn rides up (lift) and the end state too (endUp, design px) so both clear the captions; the cover (a = c = 0) is untouched
    x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = C.ground; x.fillRect(0, 0, w, h);
    x.setTransform(z, 0, 0, z, w / 2 - cx * z, h / 2 - cy * z);
    // the faint 8 px grid, over all that is visible
    const vx0 = cx - w / 2 / z, vx1 = cx + w / 2 / z, vy0 = cy - h / 2 / z, vy1 = cy + h / 2 / z;
    x.lineWidth = 1 / z; x.strokeStyle = C.grid;
    for (const major of [false, true]) {
      x.globalAlpha = major ? 0.55 : 0.28; x.beginPath(); const s = major ? 64 : 8;
      for (let gx = Math.floor(vx0 / s) * s; gx <= vx1; gx += s) if (major || gx % 64) { x.moveTo(gx, vy0); x.lineTo(gx, vy1); }
      for (let gy = Math.floor(vy0 / s) * s; gy <= vy1; gy += s) if (major || gy % 64) { x.moveTo(vx0, gy); x.lineTo(vx1, gy); }
      x.stroke();
    }
    x.globalAlpha = 1;
    // the headline, one accent on the amber marker; it leaves as the camera turns to the picture
    const ha = 1 - ease(win(t, T.go, 1.4));
    if (ha > 0.001) {
      const H = Lo.head; let fs = H.size; x.font = `700 ${fs}px ${FONT}`; const widest = Math.max(...HEAD.lines.map((l) => x.measureText(l).width)); if (widest > H.maxW) fs *= H.maxW / widest;
      x.save(); x.globalAlpha = ha; x.translate(0, -60 * (1 - ha)); x.font = `700 ${fs}px ${FONT}`; x.textBaseline = 'alphabetic';
      HEAD.lines.forEach((l, i) => {
        const yb = H.base + i * H.lh * fs / H.size;
        if (HEAD.accent[0] === i) { const k = l.indexOf(HEAD.accent[1]), x0 = H.x + x.measureText(l.slice(0, k)).width, aw = x.measureText(HEAD.accent[1]).width;
          x.fillStyle = C.amber; x.fillRect(x0 - fs * 0.1, yb - fs * 0.82, aw + fs * 0.2, fs * 1.02); }
        x.fillStyle = C.ink; x.fillText(l, H.x, yb);
      });
      x.restore();
    }
    // picture space: Snowbird's frame below the cropped sky, fitted to the picture box
    const sx = pic.w / IW, sy = pic.h / (IH - CROP), X = (u, v) => [pic.x + u * pic.w, pic.y + v * pic.h];
    const clipPic = () => { x.beginPath(); x.roundRect(pic.x, pic.y, pic.w, pic.h, 12); x.clip(); };
    // the peel: a band between edges A and B is lifted to the wireframe; it spreads to the whole picture
    const k = ease(win(t, ...T.peel)), sl = lerp(0.07, 0, k), uA = lerp(0.52, -0.1, k), uB = lerp(0.92, 1.1, k);
    const band = [X(uA, 0), X(uB, 0), X(uB - sl, 1), X(uA - sl, 1)];
    // the gloss returning: everything left of edge G is glossy again
    const g = ease(win(t, ...T.gloss)), uG = lerp(-0.1, 1.1, g), back = [X(-0.2, 0), X(uG, 0), X(uG - 0.07, 1), X(-0.2, 1)];
    x.save(); clipPic();
    if (wire) x.drawImage(wire, 0, CROP * WH / IH, WW, WH - CROP * WH / IH, pic.x, pic.y, pic.w, pic.h); else { x.fillStyle = C.ground; x.fillRect(pic.x, pic.y, pic.w, pic.h); }
    // the lights' real positions (amber, ink rim) and their real trails (ink), stepping in after the peel
    const nl = Math.floor(lights.length * win(tq, ...T.lights) + 1e-6), kt = win(tq, ...T.trails), at = (p) => [pic.x + p[0] * sx, pic.y + (p[1] - CROP) * sy];
    x.lineCap = 'round'; x.lineJoin = 'round';
    if (kt > 0) { x.strokeStyle = C.ink; x.lineWidth = 3; for (const L of lights) strokeTo(L.trail.map(at), kt); }
    lights.forEach((L, i) => { if (i >= nl) return; const [px, py] = at(L.head); x.beginPath(); x.arc(px, py, 6.5, 0, TAU); x.fillStyle = C.amber; x.fill(); x.lineWidth = 2.5; x.strokeStyle = C.ink; x.stroke(); });
    // the gloss: outside the band, and again left of G at the end
    const glossy = () => x.drawImage(gloss, 0, CROP, IW, IH - CROP, pic.x, pic.y, pic.w, pic.h);
    if (k < 1) { x.save(); x.beginPath(); x.rect(pic.x - 200, pic.y - 10, pic.w + 400, pic.h + 20); band.forEach(([p, q], i) => (i ? x.lineTo(p, q) : x.moveTo(p, q))); x.closePath(); x.clip('evenodd'); glossy(); x.restore(); }
    if (g > 0) { x.save(); poly(back); x.clip(); glossy(); x.restore(); }
    // the hard edges
    x.strokeStyle = C.ink; x.lineWidth = 3;
    if (k < 1) { for (const [p0, p1] of [[band[0], band[3]], [band[1], band[2]]]) { x.beginPath(); x.moveTo(...p0); x.lineTo(...p1); x.stroke(); } }
    if (g > 0 && g < 1) { x.beginPath(); x.moveTo(...back[1]); x.lineTo(...back[2]); x.stroke(); }
    x.restore();
    x.lineWidth = 3; x.strokeStyle = C.ink; x.beginPath(); x.roundRect(pic.x, pic.y, pic.w, pic.h, 12); x.stroke();
    // the code band / panel; each line lights while its part appears, and underlines itself in step
    const prog = [win(tq, ...T.lights), win(tq, ...T.trails), win(tq, ...T.peel)]; // per line: LIGHTS, TRAIL, renderer.render
    x.save(); x.beginPath(); x.rect(codeX, codeY, pic.w, bandH); x.clip();
    x.fillStyle = C.ground; x.fillRect(codeX, codeY, pic.w, bandH);
    x.font = `500 ${FS}px ${MONO}`; x.textBaseline = 'middle'; const top = codeY + bandH / 2 - lh * CODE.length / 2;
    CODE.forEach((line, i) => {
      const y = top + lh * (i + 0.5), p = prog[i], cover = tq < T.go, active = !cover && p > 0 && p < 1, lit = i === LIT && (cover || p > 0), tx0 = codeX + 16;
      if (lit) { x.fillStyle = C.amber; x.fillRect(tx0 - 8, y - lh * 0.4, x.measureText(line).width + 16, lh * 0.8); }
      x.fillStyle = lit ? C.fillText : cover || active || p >= 1 ? C.ink : C.slate; x.fillText(line, tx0, y + 1);
      if (active) { x.fillStyle = C.ink; x.fillRect(tx0, y + FS * 0.62, x.measureText(line).width * p, 3); }
    });
    x.restore();
    x.lineWidth = 3; x.strokeStyle = C.ink;
    if (d < 0.5) { x.beginPath(); x.moveTo(codeX, codeY); x.lineTo(codeX + pic.w, codeY); x.stroke(); }
    else { x.beginPath(); x.roundRect(codeX, codeY, pic.w, bandH, 12); x.stroke(); }
    // the tablet, closing round picture and code from top centre to bottom centre on both sides
    const tp = win(tq, ...T.tablet), tx = bx0 - TAB, ty = by0 - TAB, tw = bx1 - bx0 + TAB * 2, th = by1 - by0 + TAB * 2;
    if (tp > 0) {
      const rp = rrPoly(tx, ty, tw, th, 46); x.lineCap = 'round'; strokeTo(rp.slice(0, 28), tp); strokeTo(rp.slice(27).reverse(), tp);
      if (tp >= 1) { x.fillStyle = C.ink; x.beginPath(); x.arc(tx + tw / 2, ty + TAB / 2, 5, 0, TAU); x.fill(); }
    }
    // the sources line under the tablet, in slate, at 24 px; where the tablet is narrower than the line (portrait), two lines
    const sa = ease(win(t, 9.8, 10.4));
    if (sa > 0.001) {
      x.save(); x.globalAlpha = sa; x.font = `400 ${SRC_FS}px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'top'; x.fillStyle = C.slate;
      const parts = x.measureText(SOURCES).width > tw ? SOURCES.split(/(?<=\.site\/)/) : [SOURCES];
      parts.forEach((l, i) => x.fillText(l, tx + tw / 2, ty + th + (parts.length > 1 ? 10 : 14) + i * 28)); x.restore();
    }
    tex.needsUpdate = true; renderer.render(scene, cam);
  }
  return { render, dispose() { if (tex) tex.dispose(); mat.dispose(); geo.dispose(); renderer.dispose(); } };
}
