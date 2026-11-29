// Beats 6 and 7 of the Higgsfield showreel, as one component of 17 seconds, played as two spans.
// [0, 8] "Words": the same five steps, drawn twice by code as boxes and arrows, one column per image model. A light runs
// down each chain as it is built, then a tick lands beside every word in both columns at once (both spelt them right).
// Last, the left column softens a little and the right one is traced in amber: crisper. No generated picture is shown.
// [8, 17] "Clips": four clip tiles. Under them a cost chart grows from zero, every bar built of blocks the size of one
// still, so a clip reads as a stack of stills. Then the verdict: three tiles dim under a coral line and their bars turn
// coral (the dearest one dashed, built on a weak still); the mist loop alone stays bright, playing, traced in amber.
// A lab scene component (see ../harness.js). render(t) is a pure function of t. Apache-2.0. By c.productions.
export const meta = {
  id: 'hf-words-clips',
  title: 'Higgsfield: words and clips',
  beat: 'Two image models spelt the same five steps right, one crisper; a moving clip costs many stills, and of four clips one was good enough to use.',
  seconds: 17,
  sources: [{ title: 'Higgsfield ledger (higgsfield.c): SR-02, SR-16, T3, SR-05, SR-06, SR-08', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' }],
};

const INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5', CORAL = '#ff6b5e', NAVY = '#0b1420';
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const STEPS = ['Brief', 'Treatment', 'v0.1', 'Critics', 'Signed by the owner'];
const MODELS = ['Nano Banana 2', 'GPT Image'];
const TOP_LINE = 'Drawn by code from what the two models made';
const SPLIT = 8;
// beat 6 timings (seconds from 0)
const T_BOX = 0.3, BOX_STEP = 0.36, T_TICK = 3.0, TICK_STEP = 0.42, T_CRISP = 5.6;
// beat 7: the four tiles and the five bars. cost in credits, from the ledger
const TILES = [
  { file: 'sr06-frame.webp', name: 'Loop', cost: '14', good: false },
  { file: 'sr08-frame.webp', name: 'Stinger', cost: '18', good: false },
  { file: 'sr05-frame.webp', name: 'Moving plate', cost: '80', good: false },
  { file: 't3-mist-sheet-6x4.webp', name: 'Mist loop', cost: '14.5', good: true, sheet: { cols: 6, rows: 4, frames: 24, loop: 5.2 } },
];
const BARS = [
  { label: 'Still: 2', v: 2, kind: 'still', grow: [0.7, 0.35] },
  { label: 'Mist loop: 14.5', v: 14.5, kind: 'good', tile: 3, grow: [1.4, 0.9] },
  { label: 'Loop: 14', v: 14, kind: 'bad', tile: 0, grow: [1.65, 0.9] },
  { label: 'Stinger: 18', v: 18, kind: 'bad', tile: 1, grow: [1.9, 1.0] },
  { label: 'Moving plate: 80', v: 80, kind: 'weak', tile: 2, grow: [2.3, 1.7] },
];
const VERDICT = [4.7, 5.05, 5.4], T_GOOD = 6.0; // when each failed tile dims (beat 7 local time), and when the mist loop wins
const NOTE = 'built on a weak still', CHART = 'Cost in credits';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;

const LAY = {
  land: { DW: 1280, DH: 720,
    w6: { top: 44, names: 98, cols: [{ x: 214, y: 142 }, { x: 686, y: 142 }], bw: 380, bh: 60, pitch: 88, crisp: 600, nameFs: 28, boxFs: 28, link: true },
    w7: { tiles: [[64, 46], [358, 46], [652, 46], [946, 46]], tw: 270, th: 152, labelDy: 30, chartY: 284, rowY: 326, rowH: 58, barH: 30, labelX: 64, barX: 318, scale: 7, inline: true } },
  port: { DW: 720, DH: 1280,
    w6: { top: 76, names: 150, cols: [{ x: 100, y: 176 }, { x: 100, y: 604 }], bw: 520, bh: 50, pitch: 74, crisp: 960, nameFs: 28, boxFs: 27, link: false },
    w7: { tiles: [[48, 56], [372, 56], [48, 300], [372, 300]], tw: 300, th: 169, labelDy: 30, chartY: 570, rowY: 632, rowH: 80, barH: 26, labelX: 48, barX: 48, scale: 7.8, inline: false } },
};

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(0, 1280, 0, -720, -10, 10);
  const trash = [], keep = (x) => { trash.push(x); return x; };
  const quad = keep(new THREE.PlaneGeometry(2, 2)), unit = keep(new THREE.PlaneGeometry(1, 1));

  // the generated pictures, loaded once, same origin
  const loader = new THREE.TextureLoader();
  const texs = await Promise.all(TILES.map((tl) => loader.loadAsync(new URL(`../hf-assets/${tl.file}`, import.meta.url).href)));
  texs.forEach((tx, i) => { keep(tx); tx.colorSpace = THREE.SRGBColorSpace; tx.minFilter = THREE.LinearFilter; tx.generateMipmaps = false;
    const sh = TILES[i].sheet; if (sh) { tx.repeat.set(1 / sh.cols, 1 / sh.rows); } });

  // backdrop: house navy, a soft light that sits wherever the story is looking, a vignette, a little grain
  const bgU = { uView: { value: new THREE.Vector4(1, 0, 0, 720) }, uDim: { value: new THREE.Vector2(1280, 720) }, uGlow: { value: new THREE.Vector3(640, 360, 400) }, uWarm: { value: new THREE.Vector3(1, 0.78, 0.34) }, uK: { value: 1 } };
  const bg = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; uniform vec4 uView; uniform vec2 uDim; uniform vec3 uGlow, uWarm; uniform float uK;
      void main(){ vec2 p = vec2(gl_FragCoord.x / uView.x - uView.y, (uView.w - gl_FragCoord.y) / uView.x - uView.z), uv = p / uDim;
        vec3 col = mix(vec3(0.043, 0.078, 0.125), vec3(0.071, 0.149, 0.227), 0.8 * exp(-pow((uv.y - 0.42) / 0.5, 2.0)));
        float g = length(p - uGlow.xy) / max(uGlow.z, 1.0);
        col += uWarm * 0.07 * exp(-g * g * 1.6) * uK + vec3(0.02, 0.05, 0.06) * exp(-g * g * 0.35);
        vec2 c = (uv - 0.5) * uDim / max(uDim.x, uDim.y) * 1.5; col *= 1.0 - 0.4 * smoothstep(0.3, 0.9, length(c));
        col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 2.5 / 255.0;
        gl_FragColor = vec4(col, 1.0); }` })));
  bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);

  // the four clip tiles: textured quads, dimmed by their material colour
  const tiles = TILES.map((tl, i) => { const m = new THREE.Mesh(unit, keep(new THREE.MeshBasicMaterial({ map: texs[i], transparent: true, depthTest: false, depthWrite: false })));
    m.frustumCulled = false; m.renderOrder = 2; m.visible = false; scene.add(m); return m; });

  // small travelling lights (beads on the arrows, the head of a tracing outline): one Points cloud
  const MAXP = 64, gPos = new Float32Array(MAXP * 3), gCol = new Float32Array(MAXP * 3), gA = new Float32Array(MAXP * 2);
  const gGeo = keep(new THREE.BufferGeometry());
  gGeo.setAttribute('position', new THREE.BufferAttribute(gPos, 3).setUsage(THREE.DynamicDrawUsage));
  gGeo.setAttribute('aCol', new THREE.BufferAttribute(gCol, 3).setUsage(THREE.DynamicDrawUsage));
  gGeo.setAttribute('aA', new THREE.BufferAttribute(gA, 2).setUsage(THREE.DynamicDrawUsage));
  const glows = new THREE.Points(gGeo, keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'attribute vec3 aCol; attribute vec2 aA; varying vec3 vCol; varying float vA; void main(){ vCol = aCol; vA = aA.x; gl_PointSize = aA.y; gl_Position = projectionMatrix * viewMatrix * vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'precision highp float; varying vec3 vCol; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float c = exp(-d * d * 7.0) * 0.6 + exp(-d * d * 60.0) * 1.4; vec3 col = mix(vCol, vec3(1.0, 0.98, 0.93), exp(-d * d * 40.0)); gl_FragColor = vec4(col * c * vA * smoothstep(1.0, 0.8, d), 1.0); }' })));
  glows.frustumCulled = false; glows.renderOrder = 30; scene.add(glows);

  // every word and every code-drawn shape: a canvas laid over the picture
  const hudCv = document.createElement('canvas'), hud = hudCv.getContext('2d'), hudTex = keep(new THREE.CanvasTexture(hudCv));
  hudTex.minFilter = THREE.LinearFilter; hudTex.generateMipmaps = false; hudTex.premultiplyAlpha = true;
  const hudMesh = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: hudTex } },
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: 'varying vec2 v; void main(){ v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 v; void main(){ gl_FragColor = texture2D(map, v); }' })));
  hudMesh.frustumCulled = false; hudMesh.renderOrder = 20; scene.add(hudMesh);

  let W = 0, H = 0, lay = null, K = 1, OX = 0, OY = 0, gi = 0;
  const hex = (h) => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
  function glow(x, y, col, a, size) { if (gi >= MAXP || a <= 0.003) return; gPos.set([x, -y, 0], gi * 3); gCol.set(hex(col), gi * 3); gA.set([a, size * K], gi * 2); gi++; }

  // a rectangle traced from its top-left corner, clockwise, up to fraction p of its perimeter; returns the tracing head
  function traceRect(ctx, x, y, w, h, p) {
    const per = 2 * (w + h); let left = clamp(p) * per; const pts = [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
    ctx.beginPath(); ctx.moveTo(x, y); let head = [x, y];
    for (let i = 0; i < 4 && left > 0; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], L = Math.hypot(bx - ax, by - ay), f = Math.min(1, left / L);
      head = [lerp(ax, bx, f), lerp(ay, by, f)]; ctx.lineTo(head[0], head[1]); left -= L; }
    ctx.stroke(); return head;
  }
  function tick(ctx, x, y, s, p, col) { // a hand-like tick, drawn stroke by stroke
    if (p <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = s * 0.16; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const a = [x - s * 0.45, y], b = [x - s * 0.12, y + s * 0.33], c = [x + s * 0.5, y - s * 0.4], k1 = clamp(p / 0.35), k2 = clamp((p - 0.35) / 0.65);
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(lerp(a[0], b[0], k1), lerp(a[1], b[1], k1)); if (k2 > 0) ctx.lineTo(lerp(b[0], c[0], k2), lerp(b[1], c[1], k2)); ctx.stroke(); ctx.restore();
  }
  function text(ctx, s, x, y, { size = 26, weight = 600, col = INK, align = 'left', alpha = 1, shadow = true } = {}) {
    if (alpha <= 0) return; ctx.font = `${weight} ${size}px ${FONT}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.globalAlpha = alpha; ctx.fillStyle = col;
    if (shadow) { ctx.shadowColor = 'rgba(11,20,32,0.95)'; ctx.shadowBlur = 8; } ctx.fillText(s, x, y); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  }

  // ---- beat 6: words ----
  function words(ctx, t) {
    const L = lay.w6, crisp = sstep((t - T_CRISP) / 0.8), soft = sstep((t - T_CRISP - 0.1) / 0.9);
    text(ctx, TOP_LINE, lay.DW / 2, L.top, { size: 24, weight: 500, align: 'center', alpha: 0.8 * sstep(t / 0.5), col: INK });
    L.cols.forEach((C, ci) => {
      const lag = ci * 0.12, cx = C.x + L.bw / 2;
      const ny = lay.DW > lay.DH ? L.names : C.y - 38;
      text(ctx, MODELS[ci], cx, ny, { size: L.nameFs, weight: 600, align: 'center', alpha: 0.9 * sstep((t - 0.15 - lag) / 0.5), col: ci === 1 ? lerpCol(INK, AMBER, crisp) : INK });
      // the left column goes a little soft once the comparison is made; both stay readable
      ctx.save(); if (ci === 0 && soft > 0) { ctx.filter = `blur(${(1.1 * soft * K).toFixed(2)}px)`; ctx.globalAlpha = 1; }
      const dim = ci === 0 ? 1 - 0.28 * soft : 1;
      for (let i = 0; i < STEPS.length; i++) {
        const x = C.x, y = C.y + i * L.pitch, w = L.bw, h = L.bh, tb = T_BOX + i * BOX_STEP + lag, kb = sstep((t - tb) / 0.45);
        if (kb <= 0) continue;
        const tk = T_TICK + i * TICK_STEP + lag * 0.5, kt = clamp((t - tk) / 0.32), flash = kt > 0 ? Math.exp(-(t - tk) * 2.6) : 0;
        // the box: fill, then its outline traced, flashing teal when its word is checked
        ctx.globalAlpha = dim * kb; ctx.fillStyle = 'rgba(18,38,58,0.92)'; roundRect(ctx, x, y, w, h, 8); ctx.fill();
        ctx.lineWidth = 2; ctx.strokeStyle = lerpCol('#5d7690', TEAL, Math.min(1, flash * 1.4 + 0.35 * sstep(kt))); ctx.globalAlpha = dim;
        traceRect(ctx, x, y, w, h, sstep((t - tb) / 0.5));
        if (flash > 0.02) { ctx.save(); ctx.globalAlpha = dim * flash * 0.5; ctx.shadowColor = TEAL; ctx.shadowBlur = 18 * K; ctx.strokeStyle = TEAL; roundRect(ctx, x, y, w, h, 8); ctx.stroke(); ctx.restore(); }
        ctx.globalAlpha = 1;
        text(ctx, STEPS[i], x + 22, y + h / 2 + 1, { size: L.boxFs, weight: 600, alpha: dim * sstep((t - tb - 0.2) / 0.4), shadow: false });
        // the word is checked letter by letter: a teal line runs under it, then the tick lands
        { ctx.font = `600 ${L.boxFs}px ${FONT}`; const tw = ctx.measureText(STEPS[i]).width, ks = clamp((t - tk + 0.4) / 0.36), uy = y + h / 2 + L.boxFs * 0.56;
          if (ks > 0) { const xe = x + 22 + tw * sstep(ks); ctx.globalAlpha = dim * (ks < 1 ? 0.95 : lerp(0.95, 0.4, clamp((t - tk) / 0.5))); ctx.strokeStyle = TEAL; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.moveTo(x + 22, uy); ctx.lineTo(xe, uy); ctx.stroke(); ctx.globalAlpha = 1; if (ks < 1) glow(xe, uy, TEAL, 0.95 * dim, 22); } }
        tick(ctx, x + w - 34, y + h / 2, h * 0.52, kt, TEAL);
        // the arrow to the next box, drawn as the chain is built
        if (i < STEPS.length - 1) {
          const ka = sstep((t - tb - 0.25) / 0.3), ax = x + w / 2, ay0 = y + h + 4, ay1 = y + L.pitch - 4;
          if (ka > 0) { ctx.globalAlpha = dim * 0.85; ctx.strokeStyle = '#8aa3bb'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ax, ay0); ctx.lineTo(ax, lerp(ay0, ay1, ka)); ctx.stroke();
            if (ka > 0.9) { ctx.beginPath(); ctx.moveTo(ax - 6, ay1 - 8); ctx.lineTo(ax, ay1); ctx.lineTo(ax + 6, ay1 - 8); ctx.stroke(); } ctx.globalAlpha = 1; }
          // a light runs down the arrow while it is drawn
          const kb2 = (t - tb - 0.25) / 0.4; if (kb2 > 0 && kb2 < 1.2) glow(ax, lerp(ay0, ay1, clamp(kb2)), AMBER, 0.9 * Math.sin(Math.PI * clamp(kb2 / 1.2)), 26);
        }
      }
      ctx.restore();
    });
    // landscape: matching words joined across the gap once both are ticked (the same word, spelt right twice)
    if (L.link) for (let i = 0; i < STEPS.length; i++) {
      const tk = T_TICK + i * TICK_STEP + 0.06, k = sstep((t - tk) / 0.35); if (k <= 0) continue;
      const y = L.cols[0].y + i * L.pitch + L.bh / 2, x0 = L.cols[0].x + L.bw + 8, x1 = L.cols[1].x - 8, xm = (x0 + x1) / 2;
      ctx.globalAlpha = 0.55 * (1 - 0.4 * crisp); ctx.strokeStyle = TEAL; ctx.lineWidth = 2; ctx.setLineDash([4, 6]);
      ctx.beginPath(); ctx.moveTo(xm - (xm - x0) * k, y); ctx.lineTo(xm + (x1 - xm) * k, y); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      const f = Math.exp(-Math.max(0, t - tk) * 3); glow(xm, y, TEAL, 0.8 * f * k, 22);
    }
    // crisper: the right column traced in amber, and the word beneath it
    if (crisp > 0) {
      const C = L.cols[1], pad = 14, x = C.x - pad, y = C.y - pad, w = L.bw + 2 * pad, h = (STEPS.length - 1) * L.pitch + L.bh + 2 * pad;
      ctx.save(); ctx.strokeStyle = AMBER; ctx.lineWidth = 2.2; ctx.shadowColor = AMBER; ctx.shadowBlur = 10 * K; ctx.globalAlpha = 0.95;
      const head = traceRect(ctx, x, y, w, h, crisp); ctx.restore();
      if (crisp < 1) glow(head[0], head[1], AMBER, 1, 34);
      text(ctx, 'crisper', x + w / 2, lay.DW > lay.DH ? L.crisp : y + h + 30, { size: 26, weight: 600, col: AMBER, align: 'center', alpha: sstep((t - T_CRISP - 0.55) / 0.5) });
    }
    bgU.uGlow.value.set(lay.DW / 2 + (L.link ? 230 : 0) * crisp, lay.DW > lay.DH ? 360 : 560 + 300 * crisp, lay.DW > lay.DH ? 520 : 600);
  }

  // ---- beat 7: clips ----
  function clips(ctx, u, t) {
    const L = lay.w7, port = lay.DH > lay.DW;
    for (let j = 0; j < 4; j++) {
      const tl = TILES[j], [x, y0] = L.tiles[j], a = sstep((u - 0.05 - j * 0.12) / 0.45), y = y0 + (1 - a) * 14, m = tiles[j];
      m.visible = a > 0.001; m.position.set(x + L.tw / 2, -(y + L.th / 2), 0); m.scale.set(L.tw, L.th, 1);
      const vk = tl.good ? 0 : sstep((u - VERDICT[j]) / 0.5), gk = tl.good ? sstep((u - T_GOOD) / 0.6) : 0;
      // a failed clip sinks to a cool, dim still; the one that landed brightens and steps forward a little
      const b = 0.82 + 0.25 * gk; m.material.color.setRGB(lerp(b, 0.2, vk), lerp(b, 0.23, vk), lerp(b, 0.3, vk)); m.material.opacity = a;
      const sc = 1 + 0.06 * gk, ex = L.tw * 0.03 * gk, ey = L.th * 0.03 * gk; m.scale.set(L.tw * sc, L.th * sc, 1);
      if (tl.sheet) { const sh = tl.sheet, f = Math.floor(((t % sh.loop) + sh.loop) % sh.loop / sh.loop * sh.frames) % sh.frames, c = f % sh.cols, r = Math.floor(f / sh.cols);
        texs[j].offset.set(c / sh.cols, 1 - (r + 1) / sh.rows); }
      if (a <= 0) continue;
      // a failed clip goes under a navy veil
      if (vk > 0) { ctx.globalAlpha = a * 0.5 * vk; ctx.fillStyle = NAVY; ctx.fillRect(x, y, L.tw, L.th); ctx.globalAlpha = 1; }
      // frame edge, the label inside the frame, the name and cost under it
      ctx.globalAlpha = a * 0.6; ctx.strokeStyle = '#5d7690'; ctx.lineWidth = 1.5; ctx.strokeRect(x - ex, y - ey, L.tw + 2 * ex, L.th + 2 * ey); ctx.globalAlpha = 1;
      ctx.font = `600 24px ${FONT}`; const lw = ctx.measureText('Video made by AI').width;
      ctx.globalAlpha = a * 0.78; ctx.fillStyle = NAVY; roundRect(ctx, x - ex + 8, y - ey + 8, lw + 18, 34, 6); ctx.fill(); ctx.globalAlpha = 1;
      text(ctx, 'Video made by AI', x - ex + 17, y - ey + 26, { size: 24, weight: 600, alpha: a, shadow: false });
      const ly = y + L.th + L.labelDy + ey;
      text(ctx, tl.name, x, ly, { size: 26, weight: 600, alpha: a * (1 - 0.35 * vk), col: tl.good ? lerpCol(INK, AMBER, gk) : INK });
      text(ctx, tl.cost, x + L.tw, ly, { size: 26, weight: 700, align: 'right', alpha: a * (1 - 0.35 * vk), col: tl.good ? lerpCol(INK, AMBER, gk) : lerpCol(INK, CORAL, vk) });
      if (vk > 0) { ctx.strokeStyle = CORAL; ctx.lineWidth = 3; ctx.globalAlpha = 0.95; ctx.beginPath(); ctx.moveTo(x, y + L.th + 7); ctx.lineTo(x + L.tw * vk, y + L.th + 7); ctx.stroke(); ctx.globalAlpha = 1; }
      if (gk > 0) { ctx.save(); ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.shadowColor = AMBER; ctx.shadowBlur = 16 * K;
        const head = traceRect(ctx, x - ex - 5, y - ey - 5, L.tw + 2 * ex + 10, L.th + 2 * ey + 10, gk); ctx.restore(); if (gk < 1) glow(head[0], head[1], AMBER, 1, 36); }
    }
    // the chart: every bar is built of blocks the size of one still (2 credits)
    text(ctx, CHART, L.labelX, L.chartY, { size: 24, weight: 500, alpha: 0.75 * sstep((u - 0.5) / 0.5) });
    const vMoving = sstep((u - VERDICT[2]) / 0.5);
    BARS.forEach((bar, r) => {
      const [g0, gd] = bar.grow, k = sstep((u - g0) / gd); if (k <= 0) return;
      const yRow = L.rowY + r * L.rowH, by = L.inline ? yRow - L.barH / 2 : yRow + 8, bh = L.barH, val = bar.v * k, len = val * L.scale;
      const vk = bar.kind === 'good' ? sstep((u - T_GOOD) / 0.6) : bar.kind === 'still' ? 1 : sstep((u - VERDICT[bar.tile]) / 0.5);
      const fin = bar.kind === 'good' || bar.kind === 'still' ? AMBER : CORAL, col = lerpCol('#9fb2c4', fin, vk);
      const la = sstep((u - g0) / 0.4);
      if (L.inline) text(ctx, bar.label, L.labelX, yRow, { size: 26, weight: 600, alpha: la, col: bar.kind === 'still' || vk > 0.5 ? col : INK });
      else text(ctx, bar.label, L.labelX, yRow - 18, { size: 26, weight: 600, alpha: la, col: bar.kind === 'still' || vk > 0.5 ? col : INK });
      // the bar is counted out block by block, each block one still's worth (2 credits): a clip is a stack of stills
      const x0 = L.barX, block = 2 * L.scale, N = Math.ceil(bar.v / 2 - 1e-6), weak = bar.kind === 'weak';
      const base = bar.kind === 'still' ? 1 : lerp(0.75, bar.kind === 'good' ? 1 : 0.85, vk);
      let tip = -1, edge = 0;
      ctx.fillStyle = col;
      for (let i = 0; i < N; i++) {
        const ki = clamp((u - g0 - gd * i / N) / 0.12); if (ki <= 0) break;
        const bw = Math.min(2, bar.v - 2 * i) * L.scale - 2, hh = bh * (0.55 + 0.45 * ki), bx = x0 + i * block;
        ctx.globalAlpha = (weak ? 0.26 : base) * ki; ctx.fillRect(bx, by + (bh - hh) / 2, bw, hh);
        if (ki < 1) { ctx.globalAlpha = 0.7 * (1 - ki); ctx.fillStyle = '#ffffff'; ctx.fillRect(bx, by, bw, bh); ctx.fillStyle = col; tip = bx + bw; }
        edge = bx + bw;
      }
      if (weak && edge > 0) { ctx.globalAlpha = 0.95; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.setLineDash([9, 7]); ctx.strokeRect(x0, by, edge - x0, bh); ctx.setLineDash([]); }
      ctx.globalAlpha = 1;
      if (tip > 0 && k < 1) glow(tip, by + bh / 2, bar.kind === 'still' ? AMBER : '#cfe0ee', 0.75, 24);
      if (bar.kind === 'weak') {
        const na = sstep((u - VERDICT[2] - 0.3) / 0.5) * vMoving;
        if (L.inline) text(ctx, NOTE, x0 + 80 * L.scale + 18, yRow, { size: 24, weight: 500, col: CORAL, alpha: na });
        else text(ctx, NOTE, L.barX + 80 * L.scale, yRow - 18, { size: 24, weight: 500, col: CORAL, align: 'right', alpha: na });
      }
    });
    const gk = sstep((u - T_GOOD) / 0.6), mt = L.tiles[3];
    bgU.uGlow.value.set(lerp(lay.DW / 2, mt[0] + L.tw / 2, gk), lerp(port ? 640 : 360, mt[1] + L.th / 2, gk), lerp(port ? 700 : 620, 360, gk));
  }

  function render(time, w, h) {
    if (w !== W || h !== H) {
      W = w; H = h; lay = h > w ? LAY.port : LAY.land; renderer.setSize(w, h, false); hudCv.width = w; hudCv.height = h;
      K = Math.min(w / lay.DW, h / lay.DH); OX = (w / K - lay.DW) / 2; OY = (h / K - lay.DH) / 2;
      camera.left = -OX; camera.right = lay.DW + OX; camera.top = OY; camera.bottom = -(lay.DH + OY); camera.updateProjectionMatrix();
      bgU.uView.value.set(K, OX, OY, h); bgU.uDim.value.set(lay.DW, lay.DH);
    }
    let t = clamp(time, 0, meta.seconds);
    if (reduced) t = t < SPLIT ? 7.5 : 16.5; // one complete still for each span
    gi = 0;
    const ctx = hud; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H); ctx.setTransform(K, 0, 0, K, OX * K, OY * K);
    ctx.filter = 'none'; ctx.globalAlpha = 1;
    if (t < SPLIT) { tiles.forEach((m) => { m.visible = false; }); bgU.uK.value = 0.7; words(ctx, t); }
    else { bgU.uK.value = 1; clips(ctx, t - SPLIT, t); }
    hudTex.needsUpdate = true;
    gGeo.setDrawRange(0, gi); for (const n of ['position', 'aCol', 'aA']) gGeo.attributes[n].needsUpdate = true;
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
