// Shared drawing kit for the SGit film's lab scenes (sgit-cover, sgit-endcard): the series' shapes from
// sgit/design.md drawn in WebGL under an orthographic camera laid out in pixels (y down in layout, flipped on placement).
// Every shader writes sRGB values straight through (no colour-space conversion), so the hex colours on screen are the
// series' own. Nothing here reads a clock: callers pass t. Apache-2.0. By a scene-smith of c.productions-sgit.

export const FONT = '"DejaVu Sans", Inter, system-ui, sans-serif';
export const C = { navy: '#0f1e3d', run: '#0b1420', block: '#12263a', ink: '#f4f1e8', amber: '#ffc857', teal: '#5fd0c5', noteTitle: '#2c3440', noteText: '#0b1420' };
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const s5 = (x) => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const backOut = (x) => { x = clamp(x); const c = 1.4, u = x - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
export function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
const rgb = (hex) => { const n = parseInt(hex.slice(1), 16); return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
const glv = (hex) => `vec3(${rgb(hex).map((v) => v.toFixed(4)).join(',')})`;

export function makeKit(THREE, canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0f1e3d, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(0, 1280, 0, -720, -10, 10);
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  const unit = keep(new THREE.PlaneGeometry(1, 1));
  const mesh = (material, order) => { const m = new THREE.Mesh(unit, keep(material)); m.frustumCulled = false; m.renderOrder = order; scene.add(m); return m; };
  const place = (m, cx, cy, w, h, rot = 0) => { m.position.set(cx, -cy, 0); m.scale.set(Math.max(w, 0.0001), Math.max(h, 0.0001), 1); m.rotation.z = -rot; };

  // a canvas texture drawn at 2x; w, h in layout px
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = Math.ceil(w * 2); c.height = Math.ceil(h * 2); const g = c.getContext('2d'); g.scale(2, 2); draw(g, w, h);
    const t = keep(new THREE.CanvasTexture(c)); t.anisotropy = 4; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t; };

  // background: the cover mock's radial navy (#1b2e4a at the centre to brand navy), with grain against banding
  const bgU = { uRes: { value: new THREE.Vector2(1280, 720) }, uC: { value: new THREE.Vector2(0.5, 0.55) }, uLift: { value: 1 } };
  const bg = mesh(new THREE.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false, vertexShader: 'void main(){ gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }',
    fragmentShader: `precision highp float; uniform vec2 uRes, uC; uniform float uLift;
      void main(){ vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y), uv = p / uRes;
        vec2 r = vec2(max(uC.x, 1.0 - uC.x), max(uC.y, 1.0 - uC.y)) * 1.4142;
        float d = length((uv - uC) / r);
        vec3 col = mix(${glv('#1b2e4a')}, ${glv(C.navy)}, clamp(d / 0.65, 0.0, 1.0) * uLift + (1.0 - uLift));
        col += (fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 2.0 / 255.0;
        gl_FragColor = vec4(col, 1.0); }` }), -10);

  // a textured quad with tint, opacity and a left-to-right reveal
  const quad = (map, order = 5) => { const u = { uMap: { value: map }, uTint: { value: new THREE.Vector3(1, 1, 1) }, uOp: { value: 1 }, uReveal: { value: 1 } };
    const m = mesh(new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthTest: false, depthWrite: false, vertexShader: VS,
      fragmentShader: 'precision highp float; varying vec2 vUv; uniform sampler2D uMap; uniform vec3 uTint; uniform float uOp, uReveal; void main(){ vec4 c = texture2D(uMap, vUv); gl_FragColor = vec4(c.rgb * uTint, c.a * uOp * step(vUv.x, uReveal)); }' }), order);
    return { m, u, tint(hexOrArr) { const v = typeof hexOrArr === 'string' ? rgb(hexOrArr) : hexOrArr; u.uTint.value.set(...v); } }; };

  // a text line as a quad; spans: [[text, colour]], returns its size in layout px
  const text = (spans, px, weight = 700, opts = {}) => { const f = `${weight} ${px}px ${FONT}`, g0 = document.createElement('canvas').getContext('2d'); g0.font = f;
    const ls = opts.spacing || 0, widthOf = (s) => g0.measureText(s).width + ls * s.length;
    const tw = spans.reduce((a, [s]) => a + widthOf(s), 0), w = Math.ceil(tw + 8), h = Math.ceil(px * 1.5);
    const map = tex(w, h, (g) => { g.font = f; g.textBaseline = 'middle'; if (ls) g.letterSpacing = `${ls}px`; let x = 4; for (const [s, col] of spans) { g.fillStyle = col; g.fillText(s, x, h / 2 + px * 0.04); x += widthOf(s); } });
    const q = quad(map, opts.order || 9); q.w = w; q.h = h; return q; };

  // the sealed block's static, as a texture: each run's coverage in alpha, strength in red, a seeded phase in green
  const staticTex = (w, h, seed, { pitch = 29, hMin = 17, hMax = 21, seam = -100 } = {}) => { const r = prng(seed), L = [0.25, 0.4, 0.6, 0.8, 0.95], rows = [];
    for (let y = 0; y + hMax <= h + 1;) { if (y + hMax > seam - 7 && y < seam + 7) { y = seam + 8; continue; } rows.push(y); y += pitch; }
    return tex(w, h, (g) => { rows.forEach((y0, ri) => { const end = ri === rows.length - 1 ? w * (0.55 + r() * 0.2) : w - r() * 44; let x = r() * 7;
      while (x < end - 6) { const rw = Math.min(7 + Math.floor(Math.pow(r(), 1.3) * 38), end - x), rh = hMin + Math.floor(r() * (hMax - hMin + 1)), y = y0 + Math.floor(r() * 3);
        const lv = L[Math.floor(r() * L.length)], ph = r(); g.fillStyle = `rgb(${Math.round(lv * 255)},${Math.round(ph * 255)},0)`; g.beginPath(); g.roundRect(x, y, rw, rh, 2); g.fill(); x += rw + 3 + Math.floor(r() * 7); } }); }); };

  // a card: the readable note (cream, its text from a texture laid out in px from the top left) or the sealed block
  // (navy, teal outline, a seam across the top third, static inside). Mode 2 or 3 splits it at the edge (x or y): what
  // has crossed is already the block; it is sealed as it crosses, never after.
  const card = (order = 4) => { const u = { uSize: { value: new THREE.Vector2(100, 100) }, uM: { value: 44 }, uOrigin: { value: new THREE.Vector2() }, uMode: { value: 0 }, uEdge: { value: 0 },
      uText: { value: null }, uTextSize: { value: new THREE.Vector2(1, 1) }, uStatic: { value: null }, uPad: { value: 16 }, uT: { value: 0 }, uShim: { value: 0 }, uOp: { value: 1 },
      uGlow: { value: 1 }, uGlint: { value: 0 }, uBoost: { value: 0 }, uR: { value: 12 }, uBW: { value: 3 } };
    const m = mesh(new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthTest: false, depthWrite: false, vertexShader: VS,
      fragmentShader: `precision highp float; varying vec2 vUv;
        uniform vec2 uSize, uOrigin, uTextSize; uniform float uM, uMode, uEdge, uPad, uT, uShim, uOp, uGlow, uGlint, uBoost, uR, uBW; uniform sampler2D uText, uStatic;
        float sdRB(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
        vec4 over(vec4 a, vec4 b){ float o = a.a + b.a * (1.0 - a.a); return vec4((a.rgb * a.a + b.rgb * b.a * (1.0 - a.a)) / max(o, 1e-4), o); }
        void main(){ vec2 full = uSize + 2.0 * uM, p = vec2(vUv.x * full.x, (1.0 - vUv.y) * full.y) - uM, wp = uOrigin + p;
          float d = sdRB(p - uSize * 0.5, uSize * 0.5, min(uR, min(uSize.x, uSize.y) * 0.5)), inside = clamp(0.5 - d, 0.0, 1.0), dist = uMode < 0.5 ? -1e4 : (uMode < 1.5 ? 1e4 : (uMode < 2.5 ? wp.x - uEdge : wp.y - uEdge));
          vec4 col;
          if (dist < 0.0) {
            vec3 c = ${glv(C.ink)}; vec2 tuv = p / uTextSize;
            if (tuv.x >= 0.0 && tuv.y >= 0.0 && tuv.x <= 1.0 && tuv.y <= 1.0) { vec4 tx = texture2D(uText, vec2(tuv.x, 1.0 - tuv.y)); c = mix(c, tx.rgb, tx.a); }
            col = over(vec4(c, inside), vec4(${glv(C.amber)}, exp(-max(d, 0.0) / 15.0) * 0.38 * uGlow * step(0.0, d)));
          } else {
            vec3 c = ${glv(C.block)}, teal = ${glv(C.teal)}; vec2 suv = (p - uPad) / (uSize - 2.0 * uPad);
            if (suv.x >= 0.0 && suv.y >= 0.0 && suv.x <= 1.0 && suv.y <= 1.0) { vec4 s = texture2D(uStatic, vec2(suv.x, 1.0 - suv.y));
              float ph = s.g * 6.2832, sh = 1.0 + uShim * (0.22 * sin(uT * 1.7 + ph * 5.0) + 0.12 * sin(uT * 3.1 + ph * 11.0));
              c = mix(c, teal, clamp(s.a * s.r * sh, 0.0, 1.0)); }
            float sy = uSize.y / 3.0, seam = (1.0 - smoothstep(0.4, 1.4, abs(p.y - sy))) * step(uBW + 2.0, p.x) * step(p.x, uSize.x - uBW - 2.0);
            c = mix(c, teal, seam * 0.6);
            float b = clamp(0.5 - (abs(d + uBW * 0.5) - uBW * 0.5), 0.0, 1.0); c = mix(c, min(teal * (1.0 + uBoost), vec3(1.0)), b);
            col = over(vec4(c, inside), vec4(teal, exp(-max(d, 0.0) / 10.0) * (0.10 + 0.5 * uBoost) * step(0.0, d)));
          }
          if (uMode > 1.5) { float gl = exp(-abs(dist) / 3.0) * uGlint * inside; col.rgb = mix(col.rgb, vec3(1.0), gl); }
          gl_FragColor = vec4(col.rgb, col.a * uOp); }` }), order);
    // x, y: top left in layout px; w, h the card's size
    return { m, u, set(x, y, w, h) { const M = u.uM.value; u.uSize.value.set(Math.max(w, 0.001), Math.max(h, 0.001)); u.uOrigin.value.set(x, y); place(m, x + w / 2, y + h / 2, w + 2 * M, h + 2 * M); } }; };

  // the note's own text as a texture (title and body), laid out in px from the card's top left
  const noteText = (w, h, { title, titlePx, body, bodyPx, bodyWeight, lineH, padX, padY, gap }) => { const t = tex(w, h, (g) => {
      g.textBaseline = 'top'; g.fillStyle = C.noteTitle; g.font = `700 ${titlePx}px ${FONT}`; g.fillText(title, padX, padY);
      g.fillStyle = C.noteText; g.font = `${bodyWeight} ${bodyPx}px ${FONT}`; const words = body.split(' '), maxW = w - 2 * padX; let line = '', y = padY + titlePx * 1.15 + gap + (lineH - bodyPx) / 2;
      for (const wd of words) { const tryL = line ? line + ' ' + wd : wd; if (g.measureText(tryL).width > maxW && line) { g.fillText(line, padX, y); line = wd; y += lineH; } else line = tryL; } if (line) g.fillText(line, padX, y); });
    return { map: t, w, h }; };

  // the lock: the mock's padlock (viewBox 64), white outline on a navy body, tinted amber while it locks
  const lockTex = tex(64, 64, (g) => { g.lineWidth = 4; g.strokeStyle = '#ffffff'; g.beginPath(); g.moveTo(20, 30); g.lineTo(20, 20); g.arc(32, 20, 12, Math.PI, 0); g.lineTo(44, 30); g.stroke();
    g.fillStyle = C.navy; g.beginPath(); g.roundRect(12, 30, 40, 30, 4); g.fill(); g.stroke(); });
  const lock = (order = 8) => quad(lockTex, order);

  // a light: a disc with a soft halo, or a ring (kind 1), additive
  const light = (hex, order = 7) => { const u = { uKind: { value: 0 }, uR: { value: 7 }, uW: { value: 2 }, uI: { value: 1 }, uHalo: { value: 0.5 }, uSize: { value: 80 }, uCol: { value: new THREE.Vector3(...rgb(hex)) } };
    const m = mesh(new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: VS,
      fragmentShader: `precision highp float; varying vec2 vUv; uniform float uKind, uR, uW, uI, uHalo, uSize; uniform vec3 uCol;
        void main(){ vec2 p = (vUv - 0.5) * uSize; float d = uKind < 0.5 ? length(p) - uR : abs(length(p) - uR) - uW;
          float core = smoothstep(1.0, -1.0, d), halo = exp(-max(d, 0.0) / (uR * 0.6 + 4.0)) * uHalo;
          float fade = 1.0 - smoothstep(0.4, 0.5, length(vUv - 0.5));
          vec3 c = (uCol * (core + halo) + vec3(1.0) * core * 0.35 * (1.0 - uKind)) * uI * fade; gl_FragColor = vec4(c, 1.0); }` }), order);
    return { m, u, at(x, y) { const s = u.uSize.value = (u.uR.value + u.uW.value) * 2 + 80; place(m, x, y, s, s); } }; };

  // the edge: a 2 px dashed line, ink at 70%, from its centre, of length L, at angle rot (0 = vertical)
  const edge = (order = 3) => { const u = { uL: { value: 100 }, uOp: { value: 0.7 } };
    const m = mesh(new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthTest: false, depthWrite: false, vertexShader: VS,
      fragmentShader: `precision highp float; varying vec2 vUv; uniform float uL, uOp; void main(){ float a = vUv.y * uL; float on = step(fract(a / 9.0), 0.56); gl_FragColor = vec4(${glv(C.ink)}, on * uOp); }` }), order);
    return { m, u, set(cx, cy, L, rot = 0, th = 2) { u.uL.value = L; place(m, cx, cy, th, L, rot); } }; };

  function frame(w, h) { if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false); renderer.setViewport(0, 0, w, h);
    camera.left = 0; camera.right = w; camera.top = 0; camera.bottom = -h; camera.updateProjectionMatrix(); bgU.uRes.value.set(w, h); }
  return { THREE, renderer, scene, camera, keep, tex, quad, text, staticTex, card, noteText, lock, light, edge, place, frame, bgU, draw() { renderer.render(scene, camera); },
    dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); } };
}
