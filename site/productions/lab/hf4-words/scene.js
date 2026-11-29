// Beat 6 of the Higgsfield showreel (v0.4, vertical first): "Words". Two image models were asked to draw the same
// five steps, words and all, and here are the real pictures (Dinis Cruz, 29 Nov 2026: they may be shown).
// [0, 4] SR-02 large, the model's name set above it by code: Nano Banana 2.
// [4, 8] the strip slides on to SR-16 the same way: GPT Image.
// [8, 14] both side by side. A code-drawn check runs down the five words in both at once: a teal line under each word,
// then a teal tick beside it (ticks are placed at word positions measured by eye and by pixel in each picture and
// hard-coded below). Then a teal loupe on each picture enlarges the same word, "Treatment", to the same letter height,
// and reads across it, so the soft glow of one and the clean edges of the other can be compared. Last, a small amber
// "crisper" under GPT Image.
// The generated pictures are never redrawn or retouched: code only lays lines, ticks, rings and words over them.
// Design: higgsfield-showreel/design.md (S = short side; amber only as solid text; teal = drawn by code; one label
// per tile, bottom left). Replaces the code-only beat 6 of lab/hf-words-clips, which is left as it was.
// A lab scene component (see ../harness.js). render(t) is a pure function of t. Apache-2.0.
export const meta = {
  id: 'hf4-words',
  title: 'Higgsfield: the same words, two models (v0.4)',
  beat: 'Two image models were asked to draw the same five steps, words and all. Both spelled every word right. GPT Image was crisper.',
  seconds: 14,
  sources: [{ title: 'Higgsfield ledger (higgsfield.c): SR-02, SR-16', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' }],
};

const INK = '#f4f1e8', NAVY = '#0b1420', AMBER = '#ffc857', TEAL = '#5fd0c5';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const AI = 'Image made by AI', CRISP = 'crisper';
// the two pictures, with each step's word as a box [x0, y0, x1, y1] in the picture's own pixels (bright-pixel bounds
// of the letters, measured on these files); the loupe word is index 1, "Treatment"
const PICS = [
  { file: 'sr02-infographic.webp', model: 'Nano Banana 2',
    words: [[146, 647, 242, 679], [433, 649, 646, 679], [848, 648, 924, 679], [294, 1074, 424, 1106], [631, 1060, 813, 1133]] },
  { file: 'sr16-infographic.webp', model: 'GPT Image',
    words: [[479, 255, 655, 310], [463, 498, 835, 549], [478, 729, 625, 783], [472, 949, 706, 1003], [397, 1186, 906, 1238]] },
];
const LOUPE_WORD = 1;
// "Treatment" has no descender, so its box height is its cap height: both loupes set it to the same height on screen
// timings (seconds)
const T_SWAP = [3.55, 4.45], T_SIDE = [7.55, 8.5], T_CHECK = 8.75, CHECK_STEP = 0.42, T_LOUPE = [10.95, 11.55], T_PAN = [11.6, 13.4], T_CRISP = 12.7;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lerp = (a, b, k) => a + (b - a) * k;
const lerpR = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), w: lerp(a.w, b.w, k), h: lerp(a.h, b.h, k) });

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
// one picture in a rounded window, shown as it is: only the window (uUv), the corner radius and the opacity change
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
  const imgs = await Promise.all(PICS.map((p) => loadImg(new URL(`../hf-assets/${p.file}`, import.meta.url).href)));
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(0, 1, 1, 0, -10, 10);
  const trash = [], keep = (x) => { trash.push(x); return x; };
  const quad = keep(new THREE.PlaneGeometry(1, 1));

  let W = 0, H = 0;
  const pics = imgs.map((img, i) => {
    const t = keep(new THREE.Texture(img)); t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
    const mat = keep(new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, depthTest: false, depthWrite: false,
      uniforms: { map: { value: t }, uSize: { value: new THREE.Vector2(1, 1) }, uUv: { value: new THREE.Vector4(0, 0, 1, 1) }, uRad: { value: 0 }, uAlpha: { value: 1 } } }));
    const m = new THREE.Mesh(quad, mat); m.renderOrder = 1; m.frustumCulled = false; scene.add(m);
    const set = (r, z, rad, alpha) => {
      m.visible = alpha > 0.001 && r.x + r.w > 0 && r.x < W;
      m.position.set(r.x + r.w / 2, H - r.y - r.h / 2, 0); m.scale.set(r.w, r.h, 1); mat.uniforms.uSize.value.set(r.w, r.h);
      const f = 1 / z; mat.uniforms.uUv.value.set((1 - f) / 2, (1 - f) / 2, f, f); mat.uniforms.uRad.value = rad; mat.uniforms.uAlpha.value = alpha;
    };
    return { img, set, iw: img.naturalWidth, ih: img.naturalHeight, ia: img.naturalWidth / img.naturalHeight, ...PICS[i] };
  });

  // canvas layers redrawn from t: a navy ground under everything, ink (names, labels, ticks, loupes) over everything
  const mkLayer = (order) => {
    const c = document.createElement('canvas'), t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
    const m = new THREE.Mesh(quad, keep(new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false })));
    m.renderOrder = order; m.frustumCulled = false; scene.add(m); return { c, t, m, ctx: c.getContext('2d') };
  };
  const ground = mkLayer(0), ink = mkLayer(6);

  const rrect = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  // "Image made by AI": a solid ink pill with navy words, bottom left inside the tile (design.md section 3)
  const pill = (c, text, x, yb, fs, alpha) => {
    if (alpha <= 0.001) return;
    c.save(); c.globalAlpha = alpha; c.font = `600 ${fs}px ${FONT}`; c.textBaseline = 'middle';
    const tw = c.measureText(text).width, ph = Math.round(fs * 1.55), pw = tw + fs * 1.1, y0 = yb - ph;
    rrect(c, x, y0, pw, ph, ph / 2); c.fillStyle = INK; c.fill(); c.fillStyle = NAVY;
    c.fillText(text, x + fs * 0.55, y0 + ph / 2 + fs * 0.05); c.restore();
  };
  // a tick in a small navy disc with a teal ring; k grows it in (eased, no bounce)
  const tick = (c, x, y, r, k) => {
    if (k <= 0.001) return;
    c.save(); c.globalAlpha = clamp(k * 1.6); const rr = r * (0.6 + 0.4 * k);
    c.beginPath(); c.arc(x, y, rr, 0, 6.283); c.fillStyle = NAVY; c.fill(); c.strokeStyle = TEAL; c.lineWidth = Math.max(2, r * 0.16); c.stroke();
    c.beginPath(); c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = Math.max(2.5, r * 0.22);
    const p = [[-0.45, 0.02], [-0.12, 0.34], [0.48, -0.32]].map(([a, b]) => [x + a * rr, y + b * rr]);
    const d = clamp(k * 1.3); c.moveTo(p[0][0], p[0][1]);
    if (d < 0.4) c.lineTo(lerp(p[0][0], p[1][0], d / 0.4), lerp(p[0][1], p[1][1], d / 0.4));
    else { c.lineTo(p[1][0], p[1][1]); c.lineTo(lerp(p[1][0], p[2][0], (d - 0.4) / 0.6), lerp(p[1][1], p[2][1], (d - 0.4) / 0.6)); }
    c.stroke(); c.restore();
  };

  // layout: rectangles (top-down pixels) for each picture in each state, and the loupes
  let L = null;
  const layout = (w, h) => {
    const port = h > w, s = Math.min(w, h) / 720, safe = port ? h * 0.75 : h * 0.8, m = 16 * s;
    // each tile is its picture plus a navy band under it that holds the label, so the label never covers a word
    const label = Math.round(28 * s), pad = 12 * s, band = label * 1.55 + 2 * pad, tallyFs = 44 * s, tallyH = port ? 0 : tallyFs * 1.5;
    const fit = (p, maxW, maxH) => { let ph = maxH, pw = ph * p.ia; if (pw > maxW) { pw = maxW; ph = pw / p.ia; } return { w: pw, h: ph }; };
    // one picture large: its name above it, the picture as large as fits above the caption band
    const bigName = 52 * s, bigTop = m + bigName * 1.45;
    const big = pics.map((p) => { const f = fit(p, w - 2 * m, safe - bigTop - m - band); return { x: (w - f.w) / 2, y: bigTop, w: f.w, h: f.h }; });
    // side by side: smaller names, the two pictures as large as fit
    const sideName = 32 * s, sideTop = m + sideName * 1.55, gap = (port ? 16 : 40) * s;
    const sideMaxH = port ? (w - 2 * m - gap) / 2 / Math.min(pics[0].ia, pics[1].ia) : safe - sideTop - m - band - tallyH;
    const sf = pics.map((p) => fit(p, (w - 2 * m - gap) / 2, sideMaxH)), sw = sf[0].w + gap + sf[1].w;
    const side = [{ x: (w - sw) / 2, y: sideTop, ...sf[0] }, { x: (w - sw) / 2 + sf[0].w + gap, y: sideTop, ...sf[1] }];
    // the loupe state: in portrait the pictures stay and the loupes sit under them; in landscape the pictures move out
    // to the edges, smaller, and the loupes sit between them
    let loupeR, loupe, lpics;
    if (port) {
      lpics = side; loupeR = 134 * s;
      const cy = sideTop + Math.max(side[0].h, side[1].h) + band + 16 * s + tallyFs * 1.3 + 14 * s + loupeR;
      loupe = side.map((r) => ({ x: r.x + r.w / 2, y: cy }));
    } else {
      const lh = 360 * s, lf = pics.map((p) => fit(p, 1e9, lh));
      lpics = [{ x: m + 8 * s, y: sideTop, ...lf[0] }, { x: w - m - 8 * s - lf[1].w, y: sideTop, ...lf[1] }];
      const inner0 = lpics[0].x + lpics[0].w, inner1 = lpics[1].x, room = inner1 - inner0;
      loupeR = Math.min(150 * s, (room - 3 * 34 * s) / 4);
      const cy = sideTop + (lh + band) * 0.5;
      loupe = [{ x: inner0 + room / 2 - loupeR - 17 * s, y: cy }, { x: inner0 + room / 2 + loupeR + 17 * s, y: cy }];
    }
    L = { port, s, safe, m, w, big, bigName, side, sideName, lpics, loupe, loupeR, label, pad, band, tallyFs };
  };

  // where picture i is at time t (rect, push-in z, alpha) and how large its name is
  const placeAt = (i, t) => {
    const { big, side, lpics, port } = L;
    const off = (r, dx) => ({ ...r, x: r.x + dx });
    const k1 = sstep(T_SWAP[0], T_SWAP[1], t), k2 = sstep(T_SIDE[0], T_SIDE[1], t), k3 = port ? 0 : sstep(T_LOUPE[0] - 0.2, T_LOUPE[1], t);
    // the strip: SR-02 at centre, then slid left as SR-16 comes in from the right
    const D = Math.max(L.w * 0.5, (big[0].w + big[1].w) / 2 + 48 * L.s), strip = i === 0 ? off(big[0], -k1 * D) : off(big[1], (1 - k1) * D);
    let r = lerpR(strip, side[i], k2); if (k3 > 0) r = lerpR(r, lpics[i], k3);
    // a slow push on the picture that has the turn, so a held picture is not frozen; back to the whole picture before
    // the check, since the ticks sit at measured places in the whole picture
    const own = i === 0 ? sstep(0, T_SWAP[1], t) * (1 - k1) : sstep(T_SWAP[0], T_SIDE[0] + 0.4, t);
    const z = 1 + 0.045 * own * (1 - k2);
    const alpha = i === 0 ? sstep(0, 0.4, t) : 1;
    const nameFs = lerp(L.bigName, L.sideName, k2);
    return { r, z, alpha, nameFs };
  };
  // picture pixel (u, v) to the screen, for a rect shown whole
  const toScreen = (p, r, u, v) => [r.x + (u / p.iw) * r.w, r.y + (v / p.ih) * r.h];

  const drawFrame = (t, w, h) => {
    const C = ink.ctx, { s, pad, label } = L;
    const placed = pics.map((p, i) => placeAt(i, t));
    pics.forEach((p, i) => {
      const { r, z, alpha, nameFs } = placed[i];
      p.set(r, z, 0, alpha);
      if (r.x + r.w < -2 || r.x > w + 2) return;
      // the tile: one #12263a panel with a 12 px radius, the picture edge to edge at its top, the label band below
      const G = ground.ctx; G.save(); G.globalAlpha = alpha; rrect(G, r.x, r.y, r.w, r.h + L.band, 12 * s); G.clip(); G.fillStyle = '#12263a'; G.fillRect(r.x, r.y, r.w, r.h + L.band); G.restore();
      // the model's name, set by code above its picture
      C.save(); C.globalAlpha = alpha * sstep(0.15, 0.6, t); C.font = `600 ${Math.round(nameFs)}px ${FONT}`; C.fillStyle = INK; C.textAlign = 'center'; C.textBaseline = 'alphabetic';
      C.fillText(p.model, r.x + r.w / 2, r.y - nameFs * 0.42); C.restore();
      pill(C, AI, r.x + pad, r.y + r.h + L.band - pad, label, alpha);
    });
    if (t < T_CHECK - 0.05) return;

    // the check: down the five words, in both pictures at once: a teal line sweeps under the word, then a tick lands
    // beside it
    const tr = 13 * s;
    // the tally under each tile: how many of the five words were checked and spelled right
    const done = (t) => { let n = 0; for (let k = 0; k < 5; k++) if (t >= T_CHECK + k * CHECK_STEP + 0.3) n++; return n; };
    const ta = sstep(T_CHECK - 0.05, T_CHECK + 0.25, t), tm = L.port ? sstep(T_LOUPE[0] - 0.2, T_LOUPE[1], t) : 0;
    pics.forEach((p, i) => {
      const r = placed[i].r, under = r.y + r.h + L.band + 12 * s;
      const yMid = under + (L.port ? (L.safe - under) * 0.32 : 0), fs = lerp(L.port ? 72 * s : L.tallyFs, L.tallyFs, tm), y = lerp(yMid, under, tm);
      C.save(); C.globalAlpha = ta; C.font = `600 ${Math.round(fs)}px ${FONT}`; C.fillStyle = TEAL; C.textAlign = 'center'; C.textBaseline = 'top';
      C.fillText(`${done(t)}/5`, r.x + r.w / 2, y); C.restore();
    });
    for (let k = 0; k < 5; k++) {
      const t0 = T_CHECK + k * CHECK_STEP, sw = sstep(t0, t0 + 0.24, t), tk = sstep(t0 + 0.18, t0 + 0.42, t);
      if (sw <= 0) continue;
      pics.forEach((p, i) => {
        const r = placed[i].r, [x0, y0, x1, y1] = p.words[k];
        const [ax, ay] = toScreen(p, r, x0, y0), [bx, by] = toScreen(p, r, x1, y1);
        const ly = Math.round(by + 4 * s) + 0.5, settle = 1 - 0.55 * sstep(t0 + 0.6, t0 + 1.0, t);
        C.save(); C.strokeStyle = TEAL; C.lineWidth = 2; C.globalAlpha = settle; C.beginPath(); C.moveTo(ax, ly); C.lineTo(lerp(ax, bx, sw), ly); C.stroke(); C.restore();
        tick(C, bx + 6 * s + tr, (ay + by) / 2, tr, tk);
      });
    }

    // the loupes: the same word in both pictures, enlarged to the same letter height, read from left to right
    const la = sstep(T_LOUPE[0] + 0.1, T_LOUPE[1], t);
    if (la <= 0) return;
    const R = L.loupeR, grow = 0.55 + 0.45 * la, pan = sstep(T_PAN[0], T_PAN[1], t);
    pics.forEach((p, i) => {
      const r = placed[i].r, [x0, y0, x1, y1] = p.words[LOUPE_WORD], c = L.loupe[i];
      const zs = (0.5 * R) / (y1 - y0), half = R / zs; // screen px per picture px; half the window in picture px
      const wc = x1 - x0 > 2 * half * 0.9 ? lerp(x0 + half * 0.8, x1 - half * 0.8, pan) : (x0 + x1) / 2, vc = (y0 + y1) / 2;
      // the window on the picture, and two lines from it to the ring
      const [qx0, qy0] = toScreen(p, r, wc - half, vc - half), [qx1, qy1] = toScreen(p, r, wc + half, vc + half);
      const sx = (qx0 + qx1) / 2, sy = (qy0 + qy1) / 2, qh = (qx1 - qx0) / 2, Rg = R * grow;
      C.save(); C.globalAlpha = la; C.strokeStyle = TEAL; C.lineWidth = 2;
      C.strokeRect(Math.round(qx0) + 0.5, Math.round(qy0) + 0.5, Math.round(qx1 - qx0), Math.round(qy1 - qy0));
      const ang = Math.atan2(c.y - sy, c.x - sx), nx = -Math.sin(ang), ny = Math.cos(ang), e = Math.SQRT2 * qh * 0.72;
      C.globalAlpha = la * 0.5; C.lineWidth = 1.5;
      C.beginPath(); C.moveTo(sx + nx * e, sy + ny * e); C.lineTo(c.x + nx * Rg, c.y + ny * Rg); C.moveTo(sx - nx * e, sy - ny * e); C.lineTo(c.x - nx * Rg, c.y - ny * Rg); C.stroke();
      C.restore();
      // inside the ring: the picture's own pixels, enlarged, nothing drawn over them
      C.save(); C.globalAlpha = la; C.beginPath(); C.arc(c.x, c.y, Rg, 0, 6.283); C.clip();
      C.fillStyle = NAVY; C.fillRect(c.x - R, c.y - R, 2 * R, 2 * R);
      C.imageSmoothingEnabled = true; C.imageSmoothingQuality = 'high';
      C.drawImage(p.img, wc - half, vc - half, 2 * half, 2 * half, c.x - R, c.y - R, 2 * R, 2 * R);
      C.restore();
      C.save(); C.globalAlpha = la; C.strokeStyle = TEAL; C.lineWidth = 3 * s; C.beginPath(); C.arc(c.x, c.y, Rg, 0, 6.283); C.stroke(); C.restore();
      // the verdict, small and amber, under GPT Image's loupe
      if (i === 1) {
        const ca = sstep(T_CRISP, T_CRISP + 0.4, t);
        if (ca > 0) { C.save(); C.globalAlpha = ca; C.font = `600 ${Math.round(36 * s)}px ${FONT}`; C.fillStyle = AMBER; C.textAlign = 'center'; C.textBaseline = 'top'; C.fillText(CRISP, c.x, c.y + R + 16 * s); C.restore(); }
      }
    });
  };

  const render = (time, w, h) => {
    let t = clamp(time, 0, meta.seconds);
    if (reduced) t = 13.8;
    if (w !== W || h !== H) {
      W = w; H = h; renderer.setSize(w, h, false); cam.right = w; cam.top = h; cam.updateProjectionMatrix();
      for (const l of [ground, ink]) { l.c.width = w; l.c.height = h; l.t.dispose(); l.m.position.set(w / 2, h / 2, 0); l.m.scale.set(w, h, 1); }
      layout(w, h);
      const G = ground.ctx, gr = G.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#12263a'); gr.addColorStop(1, '#0b1420');
      ground.grad = gr;
    }
    const G = ground.ctx; G.fillStyle = ground.grad; G.fillRect(0, 0, w, h); ground.t.needsUpdate = true;
    const C = ink.ctx; C.setTransform(1, 0, 0, 1, 0, 0); C.clearRect(0, 0, w, h);
    drawFrame(t, w, h);
    ink.t.needsUpdate = true;
    renderer.clear(); renderer.render(scene, cam);
  };
  const dispose = () => { for (const x of trash) x.dispose(); renderer.dispose(); };
  return { render, dispose };
}
