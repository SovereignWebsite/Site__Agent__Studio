// Beat 7 of the Higgsfield showreel, v0.2: "Clips". One component of 9 seconds.
// 0 to 3.5 s: the one clip worth keeping, the slow mist loop, plays large in its amber frame, with its cost.
// 3.5 to 6 s: it steps aside and the three failed clips play beside it (below it in the vertical cut); one by one each
// takes the wall's not-usable state (desaturated, darkened, a coral stroke across its corner, "not usable").
// 6 to 9 s: every tile shrinks to the head of its row and a cost chart grows from zero on one scale, all bars at the same
// speed, so the 80 keeps growing long after the still's 2 has stopped.
// A lab scene component (see ../harness.js). render(t) is a pure function of t. Apache-2.0. By c.productions.
export const meta = {
  id: 'hf2-clips',
  title: 'Higgsfield: clips (v0.2)',
  beat: 'Clips cost far more than stills; of four, one was worth keeping, a slow mist loop, and one failed because it started from a weak still.',
  seconds: 9,
  sources: [{ title: 'Higgsfield ledger (higgsfield.c): T3, SR-05, SR-06, SR-08', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' }],
};

const INK = '#f4f1e8', AMBER = '#ffc857', CORAL = '#ff6b5e', NAVY = '#0b1420';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const AI = 'Video made by AI', AI_KEY = 'AI = image or video made by AI', WEAK = 'started from a weak still';

// the four clips, as the manifest describes their sheets (24 frames, 6 x 4, 480 x 270 each); cost in credits, from the ledger
const CLIPS = [
  { file: 't3-mist-sheet-480.webp', name: 'Mist loop', cost: 14.5, text: '14.5', secs: 5.2, good: true, row: 1 },
  { file: 'sr06-sheet-480.webp', name: 'Loop', cost: 14, text: '14', secs: 8.0, row: 2 },
  { file: 'sr08-sheet-480.webp', name: 'Stinger', cost: 18, text: '18', secs: 2.04, row: 3 },
  { file: 'sr05-sheet-480.webp', name: 'Moving plate', cost: 80, text: '80', secs: 5.04, row: 4, weak: true },
];
const ROWS = [{ name: 'Still', cost: 2, text: '2', good: true }, ...CLIPS];
const COLS = 6, ROWS_N = 4, FRAMES = 24;

// timings (seconds)
const T_SPLIT = 3.5, T_FAIL_IN = 3.7, T_BAD = [4.75, 5.05, 5.35], T_WEAK = 5.6, T_CHART = 6.0, T_GROW = 6.7, RATE = 50; // credits per second

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
const lerpR = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));

// layouts in design pixels: P1 the mist loop alone, P2 the four clips, P3 the chart rows
const LAY = {
  land: { DW: 1280, DH: 720,
    P1: { mist: [48, 40, 853, 480], mode: 'right' },
    P2: { tiles: [[48, 128, 520, 293], [620, 20, 300, 169], [620, 205, 300, 169], [620, 390, 300, 169]], modes: ['below', 'right', 'right', 'right'] },
    P3: { y0: 116, pitch: 100, thumb: [48, 160, 90], nameX: 226, nameDy: 0, x0: 400, scale: 9, bh: 42, barDy: 0, key: [1232, 36], keyAlign: 'right', creditsY: 50, delay: [0, 0.2, 0.28, 0.36] } },
  port: { DW: 720, DH: 1280,
    P1: { mist: [24, 280, 672, 378], mode: 'below' },
    P2: { tiles: [[24, 56, 336, 189], [24, 265, 336, 189], [24, 474, 336, 189], [24, 683, 336, 189]], modes: ['right', 'right', 'right', 'right'] },
    P3: { y0: 190, pitch: 170, thumb: [24, 192, 108], nameX: 232, nameDy: -32, x0: 232, scale: 4.6, bh: 40, barDy: 22, key: [24, 42], keyAlign: 'left', creditsY: 100, delay: [0.36, 0.24, 0.12, 0] } },
};

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(0, 1280, 0, -720, -10, 10);
  const trash = [], keep = (x) => { trash.push(x); return x; };
  const quad = keep(new THREE.PlaneGeometry(2, 2)), unit = keep(new THREE.PlaneGeometry(1, 1));

  // the four clip sheets, loaded once, same origin
  const loader = new THREE.TextureLoader();
  const texs = await Promise.all(CLIPS.map((c) => loader.loadAsync(new URL(`../hf-assets/${c.file}`, import.meta.url).href)));
  for (const tx of texs) { keep(tx); tx.colorSpace = THREE.NoColorSpace; tx.minFilter = THREE.LinearMipmapLinearFilter; tx.magFilter = THREE.LinearFilter; tx.generateMipmaps = true; tx.anisotropy = 4; }

  // backdrop: the house navy gradient, nothing else
  const bgU = { uView: { value: new THREE.Vector4(1, 0, 0, 720) }, uDim: { value: new THREE.Vector2(1280, 720) } };
  const bg = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; uniform vec4 uView; uniform vec2 uDim;
      void main(){ vec2 p = vec2(gl_FragCoord.x / uView.x - uView.y, (uView.w - gl_FragCoord.y) / uView.x - uView.z), uv = p / uDim;
        vec3 col = mix(vec3(0.043, 0.078, 0.125), vec3(0.071, 0.149, 0.227), 0.85 * exp(-pow((uv.y - 0.4) / 0.55, 2.0)));
        col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 2.0 / 255.0;
        gl_FragColor = vec4(col, 1.0); }` })));
  bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);

  // each clip: a quad that plays its sheet; the not-usable state desaturates and darkens it in the shader
  const half = new THREE.Vector2(0.5 / 2880, 0.5 / 1080);
  const tiles = CLIPS.map((c, i) => {
    const u = { map: { value: texs[i] }, uOff: { value: new THREE.Vector2() }, uSat: { value: 1 }, uBright: { value: 1 }, uAlpha: { value: 1 }, uHalf: { value: half } };
    const m = new THREE.Mesh(unit, keep(new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthTest: false, depthWrite: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `precision highp float; uniform sampler2D map; uniform vec2 uOff, uHalf; uniform float uSat, uBright, uAlpha; varying vec2 vUv;
        void main(){ vec2 rep = vec2(${(1 / COLS).toFixed(6)}, ${(1 / ROWS_N).toFixed(6)});
          vec2 uv = uOff + uHalf + vUv * (rep - 2.0 * uHalf);
          vec3 c = texture2D(map, uv).rgb; float g = dot(c, vec3(0.299, 0.587, 0.114));
          gl_FragColor = vec4(mix(vec3(g), c, uSat) * uBright, uAlpha); }` })));
    m.frustumCulled = false; m.renderOrder = i === 0 ? 3 : 2; m.visible = false; scene.add(m); return { m, u };
  });

  // every word and every code-drawn mark: a canvas laid over the pictures
  const hudCv = document.createElement('canvas'), hud = hudCv.getContext('2d'), hudTex = keep(new THREE.CanvasTexture(hudCv));
  hudTex.minFilter = THREE.LinearFilter; hudTex.generateMipmaps = false; hudTex.premultiplyAlpha = true;
  const hudMesh = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: hudTex } },
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: 'varying vec2 v; void main(){ v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 v; void main(){ gl_FragColor = texture2D(map, v); }' })));
  hudMesh.frustumCulled = false; hudMesh.renderOrder = 20; scene.add(hudMesh);

  let W = 0, H = 0, lay = null, K = 1, OX = 0, OY = 0;

  function text(ctx, s, x, y, { size = 24, weight = 600, col = INK, align = 'left', alpha = 1, base = 'middle' } = {}) {
    if (alpha <= 0.002) return; ctx.font = `${weight} ${size}px ${FONT}`; ctx.textAlign = align; ctx.textBaseline = base; ctx.globalAlpha = alpha; ctx.fillStyle = col;
    ctx.fillText(s, x, y); ctx.globalAlpha = 1;
  }
  // design.md section 3: one label per tile, bottom left, 12 px in; a solid ink pill, or a small "AI" tag on a narrow tile
  function aiLabel(ctx, r, a) {
    const [x, y, w, h] = r; ctx.font = `600 28px ${FONT}`; const lw = ctx.measureText(AI).width, ph = 42, pill = sstep((w - 250) / 20);
    if (pill > 0) {
      ctx.globalAlpha = a * pill; ctx.fillStyle = INK; roundRect(ctx, x + 12, y + h - 12 - ph, lw + 28, ph, ph / 2); ctx.fill();
      text(ctx, AI, x + 26, y + h - 12 - ph / 2 + 1, { size: 28, col: NAVY, alpha: a * pill }); }
    if (pill < 1) { ctx.globalAlpha = a * (1 - pill); ctx.fillStyle = INK; roundRect(ctx, x + 6, y + h - 6 - 32, 44, 32, 6); ctx.fill();
      text(ctx, 'AI', x + 28, y + h - 6 - 15, { size: 24, col: NAVY, align: 'center', alpha: a * (1 - pill) }); }
    ctx.globalAlpha = 1;
  }
  function tickMark(ctx, x, y, s, a) { // the wall's amber tick, top right
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = Math.max(3, s * 0.16); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(x - s * 0.45, y); ctx.lineTo(x - s * 0.12, y + s * 0.33); ctx.lineTo(x + s * 0.5, y - s * 0.4); ctx.stroke(); ctx.restore();
  }

  // where each clip's tile is at time t: P1 -> P2 -> P3, eased
  function rowY(i) { const P = lay.P3; return P.y0 + i * P.pitch; }
  function p3Rect(i) { const P = lay.P3, [tx, tw, th] = P.thumb, yc = rowY(CLIPS[i].row); return [tx, yc - th / 2, tw, th]; }
  function tileRect(i, t) {
    const k2 = sstep((t - T_SPLIT) / 0.75), d = lay.P3.delay[i], k3 = sstep((t - T_CHART - d) / (i === 0 ? 0.45 : 0.5));
    let r = i === 0 ? lerpR(lay.P1.mist, lay.P2.tiles[0], k2) : lay.P2.tiles[i].slice();
    if (i > 0) r[0] += 40 * (1 - sstep((t - T_FAIL_IN - 0.14 * (i - 1)) / 0.45));
    return lerpR(r, p3Rect(i), k3);
  }

  // the names and costs beside a tile (P1, P2)
  function tileWords(ctx, i, r, mode, a, bad) {
    if (a <= 0.002) return; const c = CLIPS[i], [x, y, w, h] = r;
    const costCol = c.good ? AMBER : lerpCol(INK, CORAL, bad);
    const tx = mode === 'right' ? x + w + 24 : x, ty = mode === 'right' ? y + 20 : y + h + 26;
    text(ctx, c.name, tx, ty, { size: 24, alpha: a });
    text(ctx, c.text, tx, ty + (mode === 'right' ? 52 : 50), { size: 48, col: costCol, alpha: a });
    if (c.weak) text(ctx, WEAK, tx, ty + 104, { size: 24, weight: 400, col: CORAL, alpha: a * sstep((t_ - T_WEAK) / 0.4) });
  }
  let t_ = 0;

  function render(time, w, h) {
    if (w !== W || h !== H) {
      W = w; H = h; lay = h > w ? LAY.port : LAY.land; renderer.setSize(w, h, false); hudCv.width = w; hudCv.height = h;
      K = Math.min(w / lay.DW, h / lay.DH); OX = (w / K - lay.DW) / 2; OY = (h / K - lay.DH) / 2;
      camera.left = -OX; camera.right = lay.DW + OX; camera.top = OY; camera.bottom = -(lay.DH + OY); camera.updateProjectionMatrix();
      bgU.uView.value.set(K, OX, OY, h); bgU.uDim.value.set(lay.DW, lay.DH);
    }
    let t = clamp(time, 0, meta.seconds); if (reduced) t = 8.9; t_ = t;
    const ctx = hud; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H); ctx.setTransform(K, 0, 0, K, OX * K, OY * K); ctx.globalAlpha = 1;
    const k2 = sstep((t - T_SPLIT) / 0.75), k3 = sstep((t - T_CHART) / 0.6), wordsA = 1 - sstep((t - T_CHART) / 0.3);

    // the tiles, playing; then their state
    [1, 2, 3, 0].forEach((i) => { const c = CLIPS[i];
      const { m, u } = tiles[i], r = tileRect(i, t), [x, y, tw, th] = r;
      const a = i === 0 ? sstep(t / 0.3) : sstep((t - T_FAIL_IN - 0.14 * (i - 1)) / 0.45);
      const bad = i === 0 ? 0 : sstep((t - T_BAD[i - 1]) / 0.45);
      m.visible = a > 0.001; m.position.set(x + tw / 2, -(y + th / 2), 0); m.scale.set(tw, th, 1);
      const f = Math.floor((((t % c.secs) + c.secs) % c.secs) / c.secs * FRAMES) % FRAMES, col = f % COLS, row = Math.floor(f / COLS);
      u.uOff.value.set(col / COLS, 1 - (row + 1) / ROWS_N); u.uAlpha.value = a; u.uSat.value = lerp(1, 0.25, bad); u.uBright.value = lerp(1, 0.68, bad);
      if (a <= 0.001) return;
      // frame: amber for the one worth keeping, a quiet edge for the rest
      ctx.globalAlpha = a; ctx.lineWidth = 2;
      if (c.good) { ctx.strokeStyle = AMBER; ctx.strokeRect(x - 1, y - 1, tw + 2, th + 2); tickMark(ctx, x + tw - 26, y + 26, Math.min(30, th * 0.28), a); }
      else { ctx.strokeStyle = 'rgba(244,241,232,0.22)'; ctx.lineWidth = 1.5; ctx.strokeRect(x - 0.75, y - 0.75, tw + 1.5, th + 1.5); }
      ctx.globalAlpha = 1;
      if (bad > 0) { // a coral stroke across the top-right corner, drawn in; then the words
        const s = Math.min(tw, th) * 0.42, k = sstep(bad * 1.2);
        ctx.save(); ctx.beginPath(); ctx.rect(x, y, tw, th); ctx.clip(); ctx.strokeStyle = CORAL; ctx.lineWidth = Math.max(4, th * 0.035); ctx.lineCap = 'butt'; ctx.globalAlpha = a;
        ctx.beginPath(); ctx.moveTo(x + tw - s, y); ctx.lineTo(x + tw - s + s * k, y + s * k); ctx.stroke(); ctx.restore();
        const na = a * sstep((t - T_BAD[i - 1] - 0.25) / 0.35) * (1 - k3);
        if (na > 0) { ctx.font = `600 24px ${FONT}`; const nw = ctx.measureText('not usable').width;
          ctx.globalAlpha = 0.72 * na; ctx.fillStyle = NAVY; roundRect(ctx, x + 12, y + 12, nw + 20, 34, 6); ctx.fill(); ctx.globalAlpha = 1;
          text(ctx, 'not usable', x + 22, y + 30, { size: 24, alpha: na }); }
      }
      aiLabel(ctx, r, a);
      // words beside the tile: P1 and P2 modes cross-fade as the tile moves
      if (i === 0) { tileWords(ctx, 0, r, lay.P1.mode, a * (1 - sstep((t - T_SPLIT) / 0.3)) * wordsA, 0); tileWords(ctx, 0, r, lay.P2.modes[0], sstep((t - T_SPLIT - 0.45) / 0.35) * wordsA, 0); }
      else tileWords(ctx, i, r, lay.P2.modes[i], a * wordsA, bad);
    });

    // the chart: one scale, labelled once; every bar grows from zero at the same speed
    if (k3 > 0) {
      const P = lay.P3, ca = sstep((t - T_CHART - 0.55) / 0.35), top = rowY(0) - P.pitch / 2 + 10, bot = rowY(4) + P.pitch / 2 - 10;
      text(ctx, AI_KEY, P.key[0], P.key[1], { size: 28, alpha: ca, align: P.keyAlign });
      text(ctx, 'credits', P.x0, P.creditsY, { size: 24, weight: 400, alpha: ca * 0.9 });
      ctx.globalAlpha = 0.35 * ca; ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(P.x0, top + P.barDy); ctx.lineTo(P.x0, bot + P.barDy); ctx.stroke(); ctx.globalAlpha = 1;
      ROWS.forEach((b, j) => {
        const yc = rowY(j), by = yc + P.barDy - P.bh / 2, ny = yc + P.nameDy;
        const bad = !b.good, col = b.good ? AMBER : CORAL;
        text(ctx, b.name, P.nameX, ny, { size: 24, alpha: ca, col: INK });
        const dur = Math.max(0.3, b.cost / RATE), k = clamp((t - T_GROW) / dur), e = 1 - Math.pow(1 - k, 2.2), val = b.cost * e, len = val * P.scale;
        if (k <= 0) return;
        if (b.weak) { ctx.globalAlpha = 0.14; ctx.fillStyle = CORAL; ctx.fillRect(P.x0, by, len, P.bh);
          ctx.globalAlpha = 1; ctx.strokeStyle = CORAL; ctx.lineWidth = 2.5; ctx.setLineDash([10, 7]); ctx.strokeRect(P.x0 + 1.25, by + 1.25, Math.max(0, len - 2.5), P.bh - 2.5); ctx.setLineDash([]);
          const wa = sstep((len - 300) / 60); text(ctx, WEAK, P.x0 + 16, by + P.bh / 2 + 1, { size: 24, weight: 400, col: CORAL, alpha: wa }); }
        else { ctx.fillStyle = col; ctx.fillRect(P.x0, by, Math.max(len, 0), P.bh); }
        const label = k >= 1 ? b.text : String(Math.floor(val));
        text(ctx, label, P.x0 + len + 14, by + P.bh / 2 + 2, { size: 48, col, alpha: 1 });
        void bad;
      });
    }
    hudTex.needsUpdate = true;
    renderer.render(scene, camera);
  }
  function dispose() { for (const d of trash) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}

function roundRect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function lerpCol(a, b, k) {
  k = Math.min(1, Math.max(0, k)); const p = (h, i) => parseInt(h.slice(1 + 2 * i, 3 + 2 * i), 16);
  return `rgb(${[0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * k)).join(',')})`;
}
