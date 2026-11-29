// "How one film was made", scene mk-sound: how the voice of "One string, many fields" was made, and why it has no music.
// The first real voice line turns into its real waveform (a silver ribbon); the eight real waveforms stack by length,
// meet one level line, and slide end to end onto a voice track, each 0.25 s after its scene starts. Then a music track
// lies under it, dark and still like a resting string, while a playhead walks the voice alone under faint stars.
// Every waveform is the real envelope of a v0.3 voice file (../mk-data/data.js). Composed for 720x1280 first,
// 1280x720 second. A lab scene component (see ../harness.js). render(t) is a pure function of t. Apache-2.0.
import { DATA } from '../mk-data/data.js';

export const meta = {
  id: 'mk-sound',
  title: 'The voice, and no music',
  beat: 'A real line of the film becomes its real waveform; eight waveforms meet one loudness and one timeline; beneath them a music track rests, dark, on purpose.',
  seconds: 13,
  sources: [
    { title: 'voice.py (how the voice is made)', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/work/c.productions-ssc/site/productions/_build/voice.py' },
    { title: "The film's scene list and voice files", url: 'https://github.com/SovereignWebsite/AgileCell__Video__SSC-Folk-Heritage/tree/dev/film/v0.3' },
  ],
};

const V = DATA.voice, WAVES = DATA.waves, LEAD = V.lead_s, TAIL = V.tail_s;
const WORDS = {
  pill: 'Voice made by AI',
  spec: [`${V.provider} ${V.model}`, `stock voice · ${V.format.replace(' mono', '')}`],
  tags: ['one pace', 'one loudness', 'timed to its scene', `${LEAD} s lead`],
  lufs: '−18 LUFS',
  voice: 'voice', music: 'music', none: 'No music', sub: 'no imitation of living traditions',
};
// the real timeline of the eight voiced scenes: each scene is lead + voice + tail (voice.py)
const SLOTS = []; { let at = 0; for (const w of WAVES) { SLOTS.push({ start: at, voice: at + LEAD, sec: w.seconds }); at += LEAD + w.seconds + TAIL; } }
const TOTAL = SLOTS.reduce((a, s) => a + LEAD + s.sec + TAIL, 0), LONGEST = Math.max(...WAVES.map((w) => w.seconds));
const PEAK = WAVES.map((w) => Math.max(...w.env)), LEVEL = 0.76;

const PAPER = '#f3ead8', SECOND = '#c3c9d6', AMBER_CSS = '#f2b45a';
const AMBER = [0.949, 0.706, 0.353], SILVER = [0.788, 0.827, 0.851];
const FONT = '"SSC Inter", Inter, system-ui, sans-serif';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const s5 = (x) => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k;
const fin = (t, a, d = 0.5) => s5((t - a) / d);
const win = (t, a, b, d = 0.5) => Math.min(fin(t, a, d), 1 - fin(t, b - d, d));

// When things happen, in seconds, matched to the voice.
const T = { pill: 0.15, text: 0.2, sweep: [0.9, 2.6], stack: 3.0, pace: 3.7, spec: 4.0, level: 4.6, loud: 5.0, time: 5.95, timed: 6.4,
  tagsOut: 7.9, music: 7.4, none: 7.9, sub: 8.5, play: [7.7, 12.9], stars: 7.5 };

// Layouts in design pixels. Portrait: no words above 102, nothing key below 870, no light from 870 to 1024.
// Landscape: no words above 58, nothing key below 576.
const LAY = {
  port: { W: 720, H: 1280, pill: [360, 140, 'c'], spec: { x: 360, y: [212, 254], al: 'c' }, sent: { x: 360, y: 560, maxW: 600, px: 36, lh: 50 },
    A: { x0: 60, x1: 660, y: 560, amp: 100 }, lanes: { x0: 60, w: 600, y0: 352, dy: 55, amp: 20 }, sup: { y: 580, amp: 92 },
    track: { x0: 60, w: 600, vy: 556, vamp: 46, my: 700, vLab: 478, mLab: 654 },
    tags: [[60, 800], [null, 800], [60, 850], [null, 850]], none: { x: 360, y: 784, px: 58, al: 'c' }, sub: { x: 360, y: [846], al: 'c' }, stars: [0.08, 0.81] },
  land: { W: 1280, H: 720, pill: [70, 92, 'l'], spec: { x: 1210, y: [80, 120], al: 'r' }, sent: { x: 840, y: 350, maxW: 720, px: 38, lh: 54 },
    A: { x0: 470, x1: 1210, y: 350, amp: 105 }, lanes: { x0: 470, w: 740, y0: 196, dy: 48, amp: 16 }, sup: { y: 360, amp: 100 },
    track: { x0: 470, w: 740, vy: 318, vamp: 52, my: 470, vLab: 238, mLab: 425 },
    tags: [[70, 250], [70, 304], [70, 358], [70, 412]], none: { x: 70, y: 300, px: 58, al: 'l' }, sub: { x: 70, y: [364, 406], al: 'l' }, stars: [0.06, 0.84] },
};

async function loadInter() {
  try {
    await Promise.all([400, 600].map(async (w) => { const f = new FontFace('SSC Inter', `url(${new URL(`../newsreel-desk/fonts/inter-latin-${w}.woff2`, import.meta.url)}) format("woff2")`, { weight: String(w), style: 'normal' }); await f.load(); document.fonts.add(f); }));
  } catch (e) { /* falls back to system Inter or sans-serif */ }
}

export async function create({ canvas, THREE, reduced }) {
  await loadInter();
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x12142e, 1); renderer.autoClear = false;
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(0, 720, 0, -1280, -10, 10);
  const quad = keep(new THREE.PlaneGeometry(2, 2)), unit = keep(new THREE.PlaneGeometry(1, 1));
  // in portrait no light may fall in the player's band (68% to 80% down): every shader multiplies by band()
  const BAND = { value: new THREE.Vector3(1280, 0, 0) };
  const bandGL = 'uniform vec3 uBand; float band(){ float y = 1.0 - gl_FragCoord.y / uBand.x; return 1.0 - uBand.y * smoothstep(0.655, 0.675, y) * smoothstep(0.815, 0.795, y); }';

  // the night: indigo, a little deeper at the top, and a field of very faint stars that wakes for the silence
  const skyU = { uRes: { value: new THREE.Vector2(720, 1280) }, uStar: { value: 0 }, uT: { value: 0 }, uRange: { value: new THREE.Vector2(0.08, 0.64) }, uBand: BAND };
  const sky = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ uniforms: skyU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.9999, 1.0); }',
    fragmentShader: `precision highp float; uniform vec2 uRes, uRange; uniform float uStar, uT; ${bandGL}
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n1(float p){ float i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(h(vec2(i, 0.0)), h(vec2(i + 1.0, 0.0)), f); }
      void main(){ vec2 uv = gl_FragCoord.xy / uRes; float yd = 1.0 - uv.y;
        vec3 c = mix(vec3(0.050, 0.055, 0.135), vec3(0.078, 0.084, 0.190), smoothstep(0.0, 0.9, yd));
        float cell = 7.0; vec2 g = floor(gl_FragCoord.xy / cell), f = fract(gl_FragCoord.xy / cell) - 0.5;
        vec2 o = vec2(h(g + 1.7), h(g + 5.3)) - 0.5; float r = h(g);
        float s = step(0.985, r) * smoothstep(0.24, 0.0, length(f - o * 0.5));
        float tw = 0.65 + 0.35 * sin(uT * (0.6 + 1.4 * h(g + 9.1)) + 6.283 * h(g + 2.2));
        float m = smoothstep(uRange.x, uRange.x + 0.05, yd) * smoothstep(uRange.y - 0.005, uRange.y - 0.03, yd);
        vec3 sc = mix(vec3(0.79, 0.83, 0.85), vec3(0.95, 0.71, 0.35), step(0.9, h(g + 4.4)));
        c += sc * s * tw * m * uStar * (0.25 + 0.75 * h(g + 3.1)) * (0.3 + 0.7 * band());
        // the ground: a low dark ridge at the horizon, faint land, and a river coming toward us, as in the first film
        float x = uv.x * uRes.x / uRes.y, hz = uRange.y;
        float ridge = 0.010 * n1(x * 3.0 + 1.3) + 0.005 * n1(x * 11.0 + 4.1) - 0.006;
        float land = smoothstep(hz - 0.002, hz + 0.002, yd + ridge);
        float d = clamp((yd - hz) / (1.0 - hz), 0.0, 1.0);
        vec3 lc = mix(vec3(0.040, 0.046, 0.105), vec3(0.055, 0.064, 0.120), n1(x * 9.0 + d * 30.0) * 0.6 + d * 0.4);
        float cx = 0.5 * uRes.x / uRes.y + (0.10 + 0.25 * d) * sin(d * 4.2 + 0.8) + 0.05 * sin(d * 11.0);
        float rw = 0.004 + 0.075 * pow(d, 1.4), dx = abs(x - cx);
        float river = smoothstep(rw, rw * 0.55, dx) * (0.5 + 0.5 * n1(vec2(x * 40.0, d * 60.0 - uT * 0.6).x + d * 90.0));
        vec3 rc = vec3(0.788, 0.827, 0.851) * river * (0.06 + 0.10 * d) + vec3(0.788, 0.827, 0.851) * smoothstep(rw * 1.8, rw, dx) * 0.02;
        rc *= smoothstep(0.0, 0.08, d);
        c = mix(c, lc + rc, land);
        c += vec3(0.79, 0.83, 0.85) * 0.025 * exp(-pow((yd - hz) / 0.006, 2.0)) * land;
        c += (h(gl_FragCoord.xy + uT) - 0.5) * 1.5 / 255.0;
        gl_FragColor = vec4(c, 1.0); }` })));
  sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);

  // ---- a ribbon: one real envelope (120 points) as a mirrored silver waveform with a soft glow round it
  const ribbonGeo = (env) => {
    const n = env.length, a = new Float32Array(n * 4 * 3), idx = [];
    env.forEach((e, i) => { const u = i / (n - 1); [2, 1, -1, -2].forEach((s, j) => { a.set([u, e, s], (i * 4 + j) * 3); }); });
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < 3; j++) { const p = i * 4 + j, q = p + 4; idx.push(p, q, p + 1, p + 1, q, q + 1); }
    const g = keep(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 4 * 3), 3)); g.setAttribute('a', new THREE.BufferAttribute(a, 3)); g.setIndex(idx); return g;
  };
  const ribbons = WAVES.map((w, i) => {
    const u = { uX: { value: new THREE.Vector2() }, uY: { value: 0 }, uAmp: { value: 1 }, uGain: { value: 1 }, uGlow: { value: 10 }, uK: { value: 1 }, uRev: { value: 1 },
      uOp: { value: 0 }, uLit: { value: -1e4 }, uLitW: { value: 50 }, uFill: { value: 1 }, uBand: BAND };
    const m = new THREE.Mesh(ribbonGeo(w.env), keep(new THREE.ShaderMaterial({ uniforms: u, side: THREE.DoubleSide, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec3 a; uniform vec2 uX; uniform float uY, uAmp, uGain, uGlow, uK; varying float vS, vU, vX, vE;
        void main(){ float s = a.z, side = sign(s), outer = step(1.5, abs(s)); float hh = max(a.y * uAmp * uGain, 0.8 * uK);
          float x = mix(uX.x, uX.y, a.x), y = uY - side * (hh + outer * uGlow);
          vS = s; vU = a.x; vX = x; vE = a.y; gl_Position = projectionMatrix * viewMatrix * vec4(x, -y, 0.0, 1.0); }`,
      fragmentShader: `precision highp float; varying float vS, vU, vX, vE; uniform float uRev, uOp, uLit, uLitW, uK, uFill; ${bandGL}
        void main(){ float as = abs(vS), rev = smoothstep(uRev + 0.004, uRev - 0.004, vU);
          float bar = 0.62 + 0.38 * step(0.42, fract(vX / (3.0 * uK)));
          float fill = (1.0 - step(1.0, as)) * (0.42 * bar * uFill + 0.75 * smoothstep(0.55, 1.0, as));
          float glow = step(1.0, as) * pow(max(0.0, 2.0 - as), 2.2) * 0.28;
          float L = exp(-pow((vX - uLit) / (uLitW * uK), 2.0));
          vec3 c = vec3(0.788, 0.827, 0.851) * (fill + glow) * (0.85 + 0.9 * L) + vec3(0.949, 0.706, 0.353) * L * (fill + glow) * 0.45;
          gl_FragColor = vec4(c * rev * uOp * band(), 1.0); }` })));
    m.frustumCulled = false; m.renderOrder = 3; scene.add(m); return { m, u };
  });

  // ---- lines: solid or dashed, a soft profile across their thickness
  const line = (rgb, order = 2) => { const u = { uCol: { value: new THREE.Vector3(...rgb) }, uOp: { value: 0 }, uDash: { value: 0 }, uSharp: { value: 3 }, uBand: BAND };
    const m = new THREE.Mesh(unit, keep(new THREE.ShaderMaterial({ uniforms: u, side: THREE.DoubleSide, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec2 vUv; varying float vX; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vX = w.x; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `precision highp float; varying vec2 vUv; varying float vX; uniform vec3 uCol; uniform float uOp, uDash, uSharp; ${bandGL}
        void main(){ float d = abs(vUv.y - 0.5) * 2.0; float a = exp(-d * d * uSharp * uSharp) ;
          if (uDash > 0.0) a *= step(fract(vX / uDash), 0.55);
          gl_FragColor = vec4(uCol * a * uOp * band(), 1.0); }` })));
    m.frustumCulled = false; m.renderOrder = order; scene.add(m); m.userData.u = u; return m; };
  // a horizontal line from x0 to x1 at y, `th` pixels thick (design pixels, times k)
  const hline = (m, x0, x1, y, th, a, k) => { m.visible = a > 0.001; m.userData.u.uOp.value = a; m.scale.set((x1 - x0) * k, th * k, 1); m.position.set(((x0 + x1) / 2) * k, -y * k, 0); };
  const vline = (m, x, y0, y1, th, a, k) => { m.visible = a > 0.001; m.userData.u.uOp.value = a; m.scale.set(th * k, (y1 - y0) * k, 1); m.rotation.z = 0; m.position.set(x * k, -((y0 + y1) / 2) * k, 0); };
  const vertical = (rgb) => { const m = line(rgb); m.material.fragmentShader = m.material.fragmentShader.replace('abs(vUv.y - 0.5)', 'abs(vUv.x - 0.5)'); return m; };

  const levelTop = line(AMBER), levelBot = line(AMBER); levelTop.userData.u.uDash.value = 12; levelBot.userData.u.uDash.value = 12;
  const scan = vertical([1, 0.92, 0.8]), scanGlow = vertical(AMBER);
  const voiceAxis = line(SILVER, 1), musicGlow = line(SILVER, 1), musicCore = line([0.85, 0.82, 0.78], 1);
  const playhead = vertical([0.95, 0.92, 0.85]), playGlow = vertical(AMBER);
  const slotTicks = SLOTS.map(() => vertical(SILVER)), leadTicks = SLOTS.map(() => vertical(AMBER));

  // ---- words: drawn on canvas at twice the size; a text material that can be swept away left of a cut
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
    const t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const textMat = (map, additive = false) => keep(new THREE.ShaderMaterial({ uniforms: { map: { value: map }, uOp: { value: 0 }, uCut: { value: -1e5 }, uSoft: { value: 30 }, uBand: BAND },
    transparent: true, depthTest: false, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    vertexShader: 'varying vec2 vUv; varying float vX; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vX = w.x; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `precision highp float; varying vec2 vUv; varying float vX; uniform sampler2D map; uniform float uOp, uCut, uSoft; ${bandGL}
      void main(){ vec4 c = texture2D(map, vUv); float k = smoothstep(uCut - uSoft, uCut + uSoft, vX); gl_FragColor = vec4(c.rgb, c.a * uOp * k * band()); }` }));
  const S = 2, c0 = document.createElement('canvas').getContext('2d');
  const measure = (s, wt, px) => { c0.font = `${wt} ${px * S}px ${FONT}`; return c0.measureText(s).width / S; };
  const words = (lines, px, wt, colr, opts = {}) => { // lines: array of strings, drawn centred on one texture
    const lh = opts.lh || px * 1.35, pad = px * 0.6, ws = lines.map((s) => measure(s, wt, px)), wmax = Math.max(...ws);
    const cw = Math.ceil((wmax + pad * 2) * S), ch = Math.ceil((lh * (lines.length - 1) + px * 1.9) * S);
    const m = new THREE.Mesh(unit, textMat(tex(cw, ch, (g, w, h) => {
      g.textBaseline = 'middle'; g.font = `${wt} ${px * S}px ${FONT}`; g.fillStyle = colr; g.shadowColor = 'rgba(8, 9, 24, 0.85)'; g.shadowBlur = px * 0.45 * S;
      lines.forEach((s, i) => { const x = opts.align === 'l' ? pad * S : opts.align === 'r' ? w - pad * S - ws[i] * S : (w - ws[i] * S) / 2;
        g.fillText(s, x, (px * 0.95 + i * lh + px * 0.06) * S); });
    })));
    m.frustumCulled = false; m.renderOrder = 6; scene.add(m); m.userData = { w: cw / S, h: ch / S, pad, tw: wmax, top: px * 1.01 }; return m; };
  const place = (m, x, y, a, al, k) => { m.visible = a > 0.001; m.material.uniforms.uOp.value = a;
    const ww = m.userData.w * k, hh = m.userData.h * k, dx = al === 'c' ? 0 : al === 'l' ? ww / 2 - m.userData.pad * k : -(ww / 2 - m.userData.pad * k);
    // y is the middle of the first line
    m.position.set(x * k + dx, -(y - m.userData.top + m.userData.h / 2) * k, 0); m.scale.set(ww, hh, 1); };
  const make = (lines, px, wt, colr, opts) => { const m = words(lines, px, wt, colr, opts); m.userData.lines = lines.length; return m; };

  // the first real voice line, wrapped to each layout's measure
  const wrap = (s, px, maxW) => { const out = []; let cur = ''; for (const wd of s.split(' ')) { const n = cur ? `${cur} ${wd}` : wd; if (measure(n, 400, px) > maxW && cur) { out.push(cur); cur = wd; } else cur = n; } out.push(cur); return out; };
  const quoteOf = (L) => make(wrap(`“${WAVES[0].text}”`, L.sent.px, L.sent.maxW), L.sent.px, 400, PAPER, { lh: L.sent.lh });
  const TXT = {
    sentP: quoteOf(LAY.port), sentL: quoteOf(LAY.land),
    specP: make(WORDS.spec, 32, 400, SECOND, { lh: 42 }), specL: make(WORDS.spec, 32, 400, SECOND, { lh: 40, align: 'r' }),
    tags: WORDS.tags.map((s) => make([s], 36, 600, PAPER)),
    lufs: make([WORDS.lufs], 36, 600, AMBER_CSS),
    voice: make([WORDS.voice], 36, 600, SECOND), music: make([WORDS.music], 36, 600, PAPER),
    none: make([WORDS.none], 58, 600, PAPER),
    subP: make([WORDS.sub], 36, 400, SECOND), subL: make(['no imitation of', 'living traditions'], 36, 400, SECOND, { lh: 42, align: 'l' }),
  };
  // the pill: amber outline, paper words
  const pill = (() => { const px = 36, tw = measure(WORDS.pill, 600, px), padX = 26, bw = tw + padX * 2, bh = 64, m0 = 16;
    const cw = Math.ceil((bw + m0 * 2) * S), ch = Math.ceil((bh + m0 * 2) * S);
    const m = new THREE.Mesh(unit, textMat(tex(cw, ch, (g) => {
      g.save(); g.shadowColor = 'rgba(242, 180, 90, 0.55)'; g.shadowBlur = 14 * S; g.strokeStyle = AMBER_CSS; g.lineWidth = 2.6 * S;
      g.beginPath(); g.roundRect(m0 * S, m0 * S, bw * S, bh * S, (bh / 2) * S); g.stroke(); g.restore();
      g.fillStyle = 'rgba(18, 20, 46, 0.55)'; g.beginPath(); g.roundRect((m0 + 1.5) * S, (m0 + 1.5) * S, (bw - 3) * S, (bh - 3) * S, (bh / 2) * S); g.fill();
      g.textBaseline = 'middle'; g.font = `600 ${px * S}px ${FONT}`; g.fillStyle = PAPER; g.fillText(WORDS.pill, (m0 + padX) * S, (m0 + bh / 2 + px * 0.06) * S);
    })));
    m.frustumCulled = false; m.renderOrder = 6; scene.add(m); m.userData = { w: cw / S, h: ch / S, pad: m0 + padX, top: bh / 2 + m0 }; return m; })();
  // small silver marks before the tags
  const dotTex = tex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(201,211,217,1)'); gr.addColorStop(0.55, 'rgba(201,211,217,0.3)'); gr.addColorStop(1, 'rgba(201,211,217,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
  const dots = WORDS.tags.map((_, i) => { const m = new THREE.Mesh(unit, textMat(dotTex, true)); m.frustumCulled = false; m.renderOrder = 7; scene.add(m); return m; });
  const glint = new THREE.Mesh(unit, textMat(dotTex, true)); glint.frustumCulled = false; glint.renderOrder = 7; scene.add(glint);
  const nubs = [0, 1].map(() => { const m = new THREE.Mesh(unit, textMat(dotTex, true)); m.frustumCulled = false; m.renderOrder = 7; scene.add(m); return m; });

  // ---- where each ribbon is, by time: the first line big, then a stack by length, then one level, then the timeline
  const stateOf = (i, t, L) => {
    const ln = L.lanes, tr = L.track;
    const big = { x0: L.A.x0, x1: L.A.x1, y: L.A.y, amp: L.A.amp, gain: 1 };
    const lane = { x0: ln.x0, x1: ln.x0 + (ln.w * WAVES[i].seconds) / LONGEST, y: ln.y0 + i * ln.dy, amp: ln.amp, gain: 1 };
    const sup = { x0: lane.x0, x1: lane.x1, y: L.sup.y, amp: L.sup.amp, gain: LEVEL / PEAK[i] };
    const x0 = tr.x0 + (tr.w * SLOTS[i].voice) / TOTAL, onT = { x0, x1: x0 + (tr.w * WAVES[i].seconds) / TOTAL, y: tr.vy, amp: tr.vamp, gain: LEVEL / PEAK[i] };
    const mix = (a, b, k) => ({ x0: lerp(a.x0, b.x0, k), x1: lerp(a.x1, b.x1, k), y: lerp(a.y, b.y, k), amp: lerp(a.amp, b.amp, k), gain: lerp(a.gain, b.gain, k) });
    let s = i === 0 ? mix(big, lane, fin(t, T.stack, 0.85)) : lane;
    s = mix(s, sup, fin(t, T.level + i * 0.035, 0.75));
    s = mix(s, onT, fin(t, T.time + i * 0.04, 0.75));
    const app = T.stack + 0.15 + (i - 1) * 0.1;
    s.op = i === 0 ? 1 : fin(t, app, 0.35);
    s.rev = i === 0 ? clamp((t - T.sweep[0]) / (T.sweep[1] - T.sweep[0])) : s5((t - app) / 0.6);
    // superimposed, the eight add up: dim each so the sum stays silver, not white
    const ks = fin(t, T.level + i * 0.035, 0.75) * (1 - fin(t, T.time + i * 0.04, 0.75)); s.op *= lerp(1, 0.36, ks); s.fill = lerp(1, 0.3, ks);
    return s;
  };

  function render(time, w, h) {
    if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false); renderer.setViewport(0, 0, w, h);
    const t = clamp(time, 0, meta.seconds), port = h >= w, L = port ? LAY.port : LAY.land, k = w / L.W;
    renderer.clear();
    BAND.value.set(h, port ? 1 : 0, 0);
    skyU.uRes.value.set(w, h); skyU.uT.value = t; skyU.uRange.value.set(L.stars[0], L.stars[1]);
    skyU.uStar.value = 0.4 + 1.2 * fin(t, T.stars, 2.5);

    // the first line: words in, then swept into their waveform, left to right
    const sweepX = lerp(L.A.x0 - 40, L.A.x1 + 40, s5((t - T.sweep[0]) / (T.sweep[1] - T.sweep[0])));
    const sent = port ? TXT.sentP : TXT.sentL, other = port ? TXT.sentL : TXT.sentP; other.visible = false;
    const nl = sent.userData.lines, sy = L.sent.y - ((nl - 1) * L.sent.lh) / 2;
    place(sent, L.sent.x, sy, fin(t, T.text, 0.6) * (1 - fin(t, T.sweep[1], 0.3)), 'c', k);
    sent.material.uniforms.uCut.value = sweepX * k; sent.material.uniforms.uSoft.value = 26 * k;
    const sw = win(t, T.sweep[0] + 0.05, T.sweep[1] + 0.15, 0.25);
    vline(scan, sweepX, L.A.y - L.A.amp * 1.25, L.A.y + L.A.amp * 1.25, 3, sw * 0.9, k);
    vline(scanGlow, sweepX, L.A.y - L.A.amp * 1.4, L.A.y + L.A.amp * 1.4, 26, sw * 0.35, k);

    // the ribbons, and the playhead walking the voice track in the silence
    const pT = clamp((t - T.play[0]) / (T.play[1] - T.play[0])), tr = L.track, px = tr.x0 + tr.w * pT, pOn = win(t, T.play[0], T.play[1] + 0.1, 0.4);
    ribbons.forEach(({ u }, i) => { const s = stateOf(i, t, L);
      u.uX.value.set(s.x0 * k, s.x1 * k); u.uY.value = s.y * k; u.uAmp.value = s.amp * k; u.uGain.value = s.gain; u.uK.value = k; u.uGlow.value = Math.max(5, s.amp * 0.22) * k;
      u.uRev.value = s.rev; u.uOp.value = s.op; u.uFill.value = s.fill; u.uLit.value = pOn > 0 ? px * k : -1e5; u.uLitW.value = 34; });

    // one loudness: a level line, top and bottom, at the height every peak now reaches
    const lv = win(t, T.level + 0.35, T.time + 0.35, 0.4), ly = L.sup.amp * LEVEL;
    hline(levelTop, L.lanes.x0 - 10, L.lanes.x0 + L.lanes.w + 10, L.sup.y - ly, 4, lv * 0.85, k);
    hline(levelBot, L.lanes.x0 - 10, L.lanes.x0 + L.lanes.w + 10, L.sup.y + ly, 4, lv * 0.85, k);
    place(TXT.lufs, L.lanes.x0 + L.lanes.w, L.sup.y - ly - 34, lv, 'r', k);

    // timed to its scene: the voice track, a mark where each scene starts and an amber mark 0.25 s later where its voice starts
    const ton = fin(t, T.time + 0.5, 0.6);
    hline(voiceAxis, tr.x0, tr.x0 + tr.w, tr.vy, 2, ton * 0.18, k);
    SLOTS.forEach((sl, i) => { const a = fin(t, T.time + 0.55 + i * 0.05, 0.4), xs = tr.x0 + (tr.w * sl.start) / TOTAL, xv = tr.x0 + (tr.w * sl.voice) / TOTAL;
      vline(slotTicks[i], xs, tr.vy - tr.vamp - 8, tr.vy + tr.vamp + 8, 3, a * 0.5, k);
      vline(leadTicks[i], xv, tr.vy - 10, tr.vy + 10, 3, a * 0.9, k); });
    place(TXT.voice, tr.x0, tr.vLab, fin(t, T.timed, 0.5), 'l', k);

    // the music track: a dark resting string, a nut and a bridge at its ends, a slow sheen and nothing more
    const mon = fin(t, T.music, 0.9);
    hline(musicGlow, tr.x0, tr.x0 + tr.w, tr.my, 14, mon * 0.07, k);
    hline(musicCore, tr.x0, tr.x0 + tr.w, tr.my, 2.2, mon * 0.38, k);
    // a slow glint travels the still string once, like moonlight on a wire
    const gu = clamp((t - T.music - 0.4) / 5.4), ga = mon * Math.sin(gu * Math.PI) * 0.5;
    glint.visible = ga > 0.001; glint.material.uniforms.uOp.value = ga; glint.scale.set(220 * k, 14 * k, 1); glint.position.set((tr.x0 + 30 + (tr.w - 60) * gu) * k, -tr.my * k, 0);
    nubs.forEach((m, j) => { const r = 16 * k; m.visible = mon > 0.001; m.material.uniforms.uOp.value = mon * 0.45; m.scale.set(r, r, 1); m.position.set((tr.x0 + j * tr.w) * k, -tr.my * k, 0); });
    place(TXT.music, tr.x0, tr.mLab, mon, 'l', k);
    vline(playhead, px, tr.vy - tr.vamp - 22, tr.my + 18, 2, pOn * 0.55, k);
    vline(playGlow, px, tr.vy - tr.vamp - 22, tr.my + 18, 22, pOn * 0.12, k);

    // the words of the silence
    place(TXT.none, L.none.x, L.none.y, fin(t, T.none, 0.7), L.none.al, k);
    const sub = port ? TXT.subP : TXT.subL; (port ? TXT.subL : TXT.subP).visible = false;
    place(sub, L.sub.x, L.sub.y[0], fin(t, T.sub, 0.7), L.sub.al, k);

    // the pill (all through), the spec line (from 4 s), the tags (one after another, gone before the silence)
    place(pill, L.pill[0], L.pill[1], fin(t, T.pill, 0.5), L.pill[2], k);
    const spec = port ? TXT.specP : TXT.specL; (port ? TXT.specL : TXT.specP).visible = false;
    place(spec, L.spec.x, L.spec.y[0], fin(t, T.spec, 0.6), L.spec.al, k);
    const tin = [T.pace, T.loud, T.timed, T.timed + 0.25];
    let rowX = 0;
    TXT.tags.forEach((m, i) => { const [x0, y] = L.tags[i], mark = 30;
      const x = x0 === null ? rowX + 34 : x0; const a = win(t, tin[i], T.tagsOut, 0.45), rise = 10 * (1 - fin(t, tin[i], 0.6));
      place(m, x + mark, y + rise, a, 'l', k); rowX = x + mark + m.userData.tw;
      const d = dots[i]; { d.visible = a > 0.001; d.material.uniforms.uOp.value = a; d.scale.set(26 * k, 26 * k, 1); d.position.set((x + 9) * k, -(y + rise) * k, 0); } });

    cam.left = 0; cam.right = w; cam.top = 0; cam.bottom = -h; cam.updateProjectionMatrix();
    renderer.render(scene, cam);
  }
  function dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
