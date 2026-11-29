// The Higgsfield showreel, v0.4: "A fair retest". One component of 12 seconds.
// 0 to 4 s: the clip SR-17, made from the good plate, plays large in its amber frame, with its cost, 80.
// 4 to 9 s: the clip steps aside (0.7 s), then the still it started from (T1-2, cost 2) joins it, beside it in landscape and below it in the vertical cut.
// It arrives still; then code alone gives it motion (a fragment shader, all from t): the amber horizon glow breathes
// and two haze layers drift across the horizon, and the teal "Drawn by code" pill says so.
// 9 to 12 s: both keep playing, a little smaller, and under them a cost chart grows on one scale at one speed:
// the still's 2 stops almost at once, the clip's 80 keeps growing. Two moving plates that look alike; one cost forty times more.
// A lab scene component (see ../harness.js). render(t) is a pure function of t. Apache-2.0. By c.productions.
export const meta = {
  id: 'hf4-retest',
  title: 'Higgsfield: a fair retest (v0.4)',
  beat: 'The retest from the good plate is faithful, but it cost 80 credits, forty stills, for motion code can add to the 2-credit still.',
  seconds: 12,
  sources: [{ title: 'Higgsfield ledger (higgsfield.c): SR-17, T1', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' }],
};

const INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5', NAVY = '#0b1420';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const VIDEO = 'Video made by AI', IMAGE = 'Image made by AI', CODE = 'Drawn by code: the motion';
const COLS = 6, ROWS_N = 4, FRAMES = 24, CLIP_S = 5.04; // manifest.json, sr17-sheet-480.webp

// timings (seconds)
const T_SPLIT = 4.0, T_PLATE = 4.6, T_MOVE = 5.4, T_CHART = 9.0, T_GROW = 9.55, RATE = 48; // credits per second

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
const lerpR = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));

// layouts in design pixels. P1: the clip alone. P2: clip and still. P3: both smaller, the chart under them.
// Landscape keeps y < 576 (bottom 20% for the caption); portrait keeps y < 960 (bottom 25%).
const LAY = {
  land: { DW: 1280, DH: 720,
    P1: { clip: [224, 84, 832, 468] },
    P2: { clip: [24, 140, 604, 339.75], plate: [652, 140, 604, 339.75] },
    P3: { clip: [96, 66, 520, 292.5], plate: [664, 66, 520, 292.5] },
    bars: { nameX: 96, x0: 200, scale: 11.2, rows: [452, 520], bh: 34, creditsY: 400 } },
  port: { DW: 720, DH: 1280,
    P1: { clip: [24, 150, 672, 640] },
    P2: { clip: [24, 96, 672, 378], plate: [24, 552, 672, 378] },
    P3: { clip: [80, 62, 560, 315], plate: [80, 432, 560, 315] },
    bars: { nameX: 24, x0: 112, scale: 6.4, rows: [836, 900], bh: 34, creditsY: 788 } },
};

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(0, 1280, 0, -720, -10, 10);
  const trash = [], keep = (x) => { trash.push(x); return x; };
  const quad = keep(new THREE.PlaneGeometry(2, 2)), unit = keep(new THREE.PlaneGeometry(1, 1));

  // the clip's sheet and the still it was made from, loaded once, same origin
  const loader = new THREE.TextureLoader();
  const [sheet, still] = await Promise.all(['sr17-sheet-480.webp', 't1-2-plate.webp'].map((f) => loader.loadAsync(new URL(`../hf-assets/${f}`, import.meta.url).href)));
  for (const tx of [sheet, still]) { keep(tx); tx.colorSpace = THREE.NoColorSpace; tx.minFilter = THREE.LinearMipmapLinearFilter; tx.magFilter = THREE.LinearFilter; tx.generateMipmaps = true; tx.anisotropy = 4; }

  // backdrop: the house navy gradient
  const bgU = { uView: { value: new THREE.Vector4(1, 0, 0, 720) }, uDim: { value: new THREE.Vector2(1280, 720) } };
  const bg = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; uniform vec4 uView; uniform vec2 uDim;
      void main(){ vec2 p = vec2(gl_FragCoord.x / uView.x - uView.y, (uView.w - gl_FragCoord.y) / uView.x - uView.z), uv = p / uDim;
        vec3 col = mix(vec3(0.043, 0.078, 0.125), vec3(0.071, 0.149, 0.227), 0.85 * exp(-pow((uv.y - 0.4) / 0.55, 2.0)));
        col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 2.0 / 255.0;
        gl_FragColor = vec4(col, 1.0); }` })));
  bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);

  const vert = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';

  // the clip: a quad that plays its sheet, frame = floor((t mod 5.04) / 5.04 * 24)
  const clipU = { map: { value: sheet }, uOff: { value: new THREE.Vector2() }, uHalf: { value: new THREE.Vector2(0.5 / 2880, 0.5 / 1080) }, uAlpha: { value: 1 }, uCrop: { value: new THREE.Vector2(1, 0) } };
  const clip = new THREE.Mesh(unit, keep(new THREE.ShaderMaterial({ uniforms: clipU, transparent: true, depthTest: false, depthWrite: false, vertexShader: vert,
    fragmentShader: `precision highp float; uniform sampler2D map; uniform vec2 uOff, uHalf, uCrop; uniform float uAlpha; varying vec2 vUv;
      void main(){ vec2 rep = vec2(${(1 / COLS).toFixed(6)}, ${(1 / ROWS_N).toFixed(6)});
        gl_FragColor = vec4(texture2D(map, uOff + uHalf + vec2(uCrop.y + vUv.x * uCrop.x, vUv.y) * (rep - 2.0 * uHalf)).rgb, uAlpha); }` })));
  clip.frustumCulled = false; clip.renderOrder = 2; scene.add(clip);

  // the still, given motion by code alone: the horizon glow breathes, two haze layers drift, the sky barely stirs.
  // Everything is a function of uT; uAmp brings the motion in from zero so the viewer sees the still first.
  const plateU = { map: { value: still }, uT: { value: 0 }, uAmp: { value: 0 }, uAlpha: { value: 0 }, uCrop: { value: new THREE.Vector2(1, 0) } };
  const plate = new THREE.Mesh(unit, keep(new THREE.ShaderMaterial({ uniforms: plateU, transparent: true, depthTest: false, depthWrite: false, vertexShader: vert.replace(/vUv/g, 'vUv0'),
    fragmentShader: `precision highp float; uniform sampler2D map; uniform float uT, uAmp, uAlpha; uniform vec2 uCrop; varying vec2 vUv0;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
      float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.03 + vec2(17.0, 9.0); a *= 0.5; } return s; }
      void main(){
        vec2 vUv = vec2(uCrop.y + vUv0.x * uCrop.x, vUv0.y), uv = vUv; float T = uT;
        // the sky stirs: a tiny, slow sideways displacement above the horizon only
        float sky = smoothstep(0.34, 0.5, uv.y);
        uv.x += (fbm(vec2(uv.x * 2.5 + T * 0.04, uv.y * 5.0)) - 0.5) * 0.008 * sky * uAmp;
        vec3 c = texture2D(map, uv).rgb;
        // the glow breathes: only the warm pixels around the horizon sun, a slow 3.4 s breath
        vec2 g = vec2((vUv.x - 0.69) * 1.778, vUv.y - 0.268);
        float gm = exp(-dot(g, g) / 0.03), core = exp(-dot(g, g) / 0.006);
        float warm = clamp((c.r - c.b) * 2.5, 0.0, 1.0);
        float br = 0.5 + 0.5 * sin(T * 6.2831853 / 3.4 - 1.5708);
        c *= 1.0 + uAmp * (0.75 * br - 0.2) * gm * warm;
        c += uAmp * br * core * 0.07 * vec3(1.0, 0.62, 0.22);
        // haze: two low-frequency layers drifting at different speeds across a band on the horizon
        float band = exp(-pow((vUv.y - 0.25) / 0.13, 2.0));
        float h1 = smoothstep(0.42, 0.82, fbm(vec2(vUv.x * 2.0 - T * 0.055, vUv.y * 6.0 + 3.0)));
        float h2 = smoothstep(0.45, 0.85, fbm(vec2(vUv.x * 3.4 + T * 0.03 + 7.0, vUv.y * 9.0 - T * 0.01)));
        float haze = uAmp * band * (0.32 * h1 + 0.2 * h2);
        vec3 hc = mix(vec3(0.42, 0.55, 0.60), vec3(1.0, 0.68, 0.34), clamp(gm * 1.3, 0.0, 1.0));
        c = 1.0 - (1.0 - c) * (1.0 - hc * haze);
        gl_FragColor = vec4(c, uAlpha); }` })));
  plate.frustumCulled = false; plate.renderOrder = 2; plate.visible = false; scene.add(plate);

  // every word and code-drawn mark: one canvas over the pictures
  const hudCv = document.createElement('canvas'), hud = hudCv.getContext('2d'), hudTex = keep(new THREE.CanvasTexture(hudCv));
  hudTex.minFilter = THREE.LinearFilter; hudTex.generateMipmaps = false; hudTex.premultiplyAlpha = true;
  const hudMesh = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: hudTex } },
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: 'varying vec2 v; void main(){ v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 v; void main(){ gl_FragColor = texture2D(map, v); }' })));
  hudMesh.frustumCulled = false; hudMesh.renderOrder = 20; scene.add(hudMesh);

  let W = 0, H = 0, lay = null, K = 1, OX = 0, OY = 0;

  function text(ctx, s, x, y, { size = 24, weight = 600, col = INK, align = 'left', alpha = 1 } = {}) {
    if (alpha <= 0.002) return 0; ctx.font = `${weight} ${size}px ${FONT}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.globalAlpha = alpha; ctx.fillStyle = col;
    ctx.fillText(s, x, y); const w = ctx.measureText(s).width; ctx.globalAlpha = 1; return w;
  }
  // design.md section 3: one label per tile, bottom left, 12 px in, a solid ink pill with navy text
  function aiLabel(ctx, r, s, a) {
    if (a <= 0.002) return; const [x, y, , h] = r; ctx.font = `600 28px ${FONT}`; const lw = ctx.measureText(s).width, ph = 42;
    ctx.globalAlpha = a; ctx.fillStyle = INK; roundRect(ctx, x + 12, y + h - 12 - ph, lw + 28, ph, ph / 2); ctx.fill();
    text(ctx, s, x + 26, y + h - 12 - ph / 2 + 1, { size: 28, col: NAVY, alpha: a });
  }
  // the teal outline pill for what code drew; it sits above the tile, in the name row, so the tile keeps one label
  function codePill(ctx, x, yc, a) {
    if (a <= 0.002) return; ctx.font = `600 28px ${FONT}`; const lw = ctx.measureText(CODE).width, ph = 42;
    ctx.globalAlpha = a; ctx.strokeStyle = TEAL; ctx.lineWidth = 2; roundRect(ctx, x + 1, yc - ph / 2, lw + 28, ph, ph / 2); ctx.stroke();
    text(ctx, CODE, x + 15, yc + 1, { size: 28, col: TEAL, alpha: a });
  }
  function frame(ctx, r, a) { // usable: the 2 px amber frame
    if (a <= 0.002) return; const [x, y, w, h] = r; ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.strokeRect(x - 1, y - 1, w + 2, h + 2); ctx.globalAlpha = 1;
  }
  // a cost at the right end of the name row: the number at 48 px in amber, "credits" after it
  function cost(ctx, num, xr, yc, a) {
    if (a <= 0.002) return; ctx.font = `400 24px ${FONT}`; const cw = ctx.measureText('credits').width;
    text(ctx, 'credits', xr, yc + 6, { size: 24, weight: 400, align: 'right', alpha: a });
    text(ctx, num, xr - cw - 10, yc, { size: 48, col: AMBER, align: 'right', alpha: a });
  }
  // a tile narrower than 16:9 (the vertical cut's opening) shows a centred crop of the picture, held on the horizon sun
  function place(m, r, cropU) { const [x, y, w, h] = r; m.position.set(x + w / 2, -(y + h / 2), 0); m.scale.set(w, h, 1);
    const s = Math.min(1, (w / h) / (16 / 9)); cropU.value.set(s, clamp(0.6 - s / 2, 0, 1 - s)); }

  function render(time, w, h) {
    if (w !== W || h !== H) {
      W = w; H = h; lay = h > w ? LAY.port : LAY.land; renderer.setSize(w, h, false); hudCv.width = w; hudCv.height = h;
      K = Math.min(w / lay.DW, h / lay.DH); OX = (w / K - lay.DW) / 2; OY = (h / K - lay.DH) / 2;
      camera.left = -OX; camera.right = lay.DW + OX; camera.top = OY; camera.bottom = -(lay.DH + OY); camera.updateProjectionMatrix();
      bgU.uView.value.set(K, OX, OY, h); bgU.uDim.value.set(lay.DW, lay.DH);
    }
    let t = clamp(time, 0, meta.seconds); if (reduced) t = 11.0;
    const ctx = hud; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H); ctx.setTransform(K, 0, 0, K, OX * K, OY * K); ctx.globalAlpha = 1;
    const k2 = sstep((t - T_SPLIT) / 0.7), k3 = sstep((t - T_CHART) / 0.6), rowA = 1 - sstep((t - T_CHART) / 0.35);

    // the clip: P1 -> P2 -> P3
    const rc = lerpR(lerpR(lay.P1.clip, lay.P2.clip, k2), lay.P3.clip, k3), ca = sstep(t / 0.3);
    place(clip, rc, clipU.uCrop); clipU.uAlpha.value = ca;
    const f = Math.floor((t % CLIP_S) / CLIP_S * FRAMES) % FRAMES;
    clipU.uOff.value.set((f % COLS) / COLS, 1 - (Math.floor(f / COLS) + 1) / ROWS_N);

    // the still: arrives (sliding in 40 px), holds still, then code gives it motion
    const pa = sstep((t - T_PLATE) / 0.5), slide = 40 * (1 - sstep((t - T_PLATE) / 0.6)), amp = sstep((t - T_MOVE) / 0.9);
    const rp = lerpR(lay.P2.plate, lay.P3.plate, k3); if (lay === LAY.port) rp[1] += slide; else rp[0] += slide;
    plate.visible = pa > 0.001; place(plate, rp, plateU.uCrop); plateU.uAlpha.value = pa; plateU.uAmp.value = amp; plateU.uT.value = t;

    // the clip's tile and words
    frame(ctx, rc, ca); aiLabel(ctx, rc, VIDEO, ca);
    const rowC = rc[1] - 30;
    text(ctx, 'The clip', rc[0], rowC + 4, { size: 24, alpha: ca * rowA });
    cost(ctx, '80', rc[0] + rc[2], rowC, ca * rowA);
    // the still's tile and words; the teal pill comes in with the motion, and stays as the still's name
    frame(ctx, rp, pa); aiLabel(ctx, rp, IMAGE, pa);
    const rowP = rp[1] - 30;
    text(ctx, 'The still', rp[0], rowP + 4, { size: 24, alpha: pa * (1 - amp) });
    codePill(ctx, rp[0], rowP + 2, pa * amp);
    cost(ctx, '2', rp[0] + rp[2], rowP, pa * rowA);

    // the chart: one scale, labelled once; both bars grow from zero at the same speed, numbers at the bar ends in 48 px
    if (k3 > 0) {
      const B = lay.bars, ba = sstep((t - T_CHART - 0.4) / 0.4);
      text(ctx, 'credits', B.x0, B.creditsY, { size: 24, weight: 400, alpha: ba * 0.9 });
      ctx.globalAlpha = 0.35 * ba; ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(B.x0, B.rows[0] - 30); ctx.lineTo(B.x0, B.rows[1] + 30); ctx.stroke(); ctx.globalAlpha = 1;
      [{ name: 'clip', cost: 80 }, { name: 'still', cost: 2 }].forEach((b, j) => {
        const yc = B.rows[j], by = yc - B.bh / 2;
        text(ctx, b.name, B.nameX, yc + 2, { size: 24, alpha: ba });
        const dur = Math.max(0.3, b.cost / RATE), k = clamp((t - T_GROW) / dur), e = 1 - Math.pow(1 - k, 2.2), val = b.cost * e, len = val * B.scale;
        if (k <= 0) return;
        ctx.fillStyle = AMBER; ctx.fillRect(B.x0, by, Math.max(len, 1.5), B.bh);
        text(ctx, k >= 1 ? String(b.cost) : String(Math.floor(val)), B.x0 + len + 14, yc + 2, { size: 48, col: AMBER });
      });
    }
    hudTex.needsUpdate = true;
    renderer.render(scene, camera);
  }
  function dispose() { for (const d of trash) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}

function roundRect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
