// One door, two worlds: beat 4 of dev-debriefs film 01, the centre of the film.
// 0 to 5 s: the camera lands on the door's code, five lines, two lit (twin: teal dashed, live: amber solid).
// 5 to 10 s: the slow pull out, wider than any other shot; the map doubles (real AWS above, the glass twin below in a
// browser window); the switch sends one envelope to each world and the same answer card comes back from both.
// 10 to 13 s: two quirks are copied from AWS into the twin. 13 to 17 s: a call to an unknown service hits the coral
// guard at the door, 501, and nothing passes. 17 to 25 s: the twin's log fills, baseline, attack, surge.
// A lab scene (see ../harness.js). Every frame is a pure function of t; the only randomness is a fixed-seed PRNG run
// once in create(). Every label, time and service name comes from `params`. Apache-2.0.
export const meta = {
  id: 'dd-door',
  title: 'One door, two worlds',
  beat: 'Every AWS call goes through one door: behind it real AWS, or a twin in the browser that answers in AWS formats, quirks included; an unknown call stops at the door, and the twin can be loaded with an attack or a surge.',
  seconds: 25,
  sources: [
    { title: 'Site__Platform__AWS, dev debrief 01 fact sheet, block e (transport.js:5-30; test/twin.e2e.cjs:105; twin.js:449 and :577; twin/packs)', url: 'https://github.com/SovereignWebsite/Site__Platform__AWS' },
  ],
};

export const params = {
  badge: 'TWIN ONLY',
  corner: 'synthetic data',
  // The door, in spirit (transport.js:5-30), trimmed to fit: at most 3 lines in v0.2 (shown only in the close-up), about 40 characters, 2 lit.
  code: [
    { text: '// transport.js: every AWS call' },
    { text: 'if (twin) return AwsTwin.handle(url, init)', lit: 'twin' },
    { text: 'return fetch(url, init)', lit: 'live' },
  ],
  doorLabel: 'transport.js',
  page: 'page',
  real: 'real AWS',
  twin: 'twin: synthetic',
  // The ring: live doors are solid amber; the others are read from the twin (beat 3), drawn frosted in the real world.
  services: [
    { name: 'STS', live: true },
    { name: 'S3', live: true },
    { name: 'IAM', live: true },
    { name: 'Cost Explorer', live: true },
    { name: 'Route 53', live: false },
    { name: 'CloudTrail', live: false },
  ],
  target: 2, // the service the envelope visits in both worlds (must be a live door)
  request: 'GET',
  answer: '200 OK',
  quirks: ['IAM policies URL-encoded', 'S3 paging past 1000 keys'],
  unknown: 'unknown service',
  guard: '501 NotImplemented',
  noLeak: 'twin → AWS: 0 calls',
  log: 'twin log',
  packs: [
    { name: 'baseline', caption: '25 visitors / h', every: 0.6, label: 'src', paths: ['GET /  200', 'GET /pricing  200', 'GET /docs  200', 'GET /blog  200'] },
    { name: 'attack', caption: 'one source, scanning', every: 0.17, label: 'src A', paths: ['GET /admin  404', 'GET /.git/config  404', 'GET /login.php  404', 'GET /.env  404', 'GET /backup.zip  404', 'GET /config.yml  404'] },
    { name: 'surge', caption: '250 visitors / h', every: 0.06, label: 'src', paths: ['GET /  200', 'GET /pricing  200', 'GET /docs  200', 'GET /blog  200', 'GET /signup  200'] },
  ],
  times: {
    land: 0.8, lit: [1.3, 2.4], pullOut: 5.0, pullDur: 1.4, twinDraw: 6.4,
    live: 7.0, flip: 8.55, twinRun: 8.8, run: 0.75, back: 0.75,
    quirks: [10.0, 11.45], quirkDur: 1.45,
    doorIn: 13.0, call: 13.9, hit: 14.55, noLeak: 15.3,
    logIn: 16.6, packs: [17.5, 20.0, 22.4], end: 25,
  },
};

const P = params, T = P.times;
const C = { navy: '#0b1420', navy2: '#12263a', ink: '#f4f1e8', amber: '#ffc857', teal: '#5fd0c5', coral: '#ff6b5e' };
const SANS = 'Inter, system-ui, "Segoe UI", sans-serif', MONO = '"JetBrains Mono", "DejaVu Sans Mono", ui-monospace, monospace';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
const cubic = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const win = (t, a, d) => cubic((t - a) / d);
const prng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };

// Layout in world units, y up. Landscape first (wide shot 14 units tall); portrait stacks AWS, page, twin.
const BOX_W = 10.7, BOX_H = 4.1, TWIN_H = 2.6, TDOOR_Y = 1.65, TDOOR_DX = 1.75, COLX = [0.6, 5.7], ROWY = [1.25, 2.2, 3.15];
const LAYOUT = {
  land: {
    page: [-7.9, 0, 6.6, 6.4], code: [-7.9, 1.0, 5.9, 2.4], door: [-4.6, 0], sw: [-3.4, 0],
    real: [5.85, 3.5], twin: [5.85, -2.6], slots: [[-9.5, -1.95], [-6.3, -1.95]], chip: [5.85, 0.95, -0.6], twinRight: false,
    slots6: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], // grid cell per service; the target sits nearest the paths
    path: (d) => [[-3.4, 0], [-2.0, 0], [-0.3, d[1]], [d[0] - 0.42, d[1]]],
    guard: [-3.6, 1.35], noLeak: [-3.25, 2.45], unknownDy: 0.55, unknownDx: -0.9, doorLabel: [-2.35, -0.9],
    cam: { code: [-7.9, 0.85, 3.75], start: 5.6, wide: [0, 0, 14], door: [-3.7, 0.4, 7], log: [5.85, -1.05, 6.4] },
    log: { c: [5.85, -1.0], w: BOX_W, h: 3.9, title: [0.35, 0.42], tabs: [2.35, 0.42], tabSize: 0.27, rows: [0.35, 0.85, 6.0, 2.87, 7], font: 0.25, hist: [6.75, 1.35, 3.6, 1.65], cap: [8.55, 3.45], capSize: 0.3 },
  },
  port: {
    page: [-2.05, 0.6, 6.6, 5.4], code: [-2.05, 1.25, 5.7, 2.2], door: [1.25, 0.6], sw: [2.35, 0.6],
    real: [0, 6.4], twin: [0, -4.35], slots: [[-3.65, -1.25], [-0.45, -1.25]], chip: [0, 4.0, 3.8], twinRight: true,
    slots6: [[1, 0], [1, 1], [1, 2], [0, 0], [0, 1], [0, 2]],
    path: (d, up) => [[2.35, 0.6], [3.4, 0.6], [3.4, up ? 4.25 : -2.55], [d[0], up ? 4.25 : -2.55], [d[0], d[1] + (up ? -0.45 : 0.45)]],
    guard: [2.0, 2.05], noLeak: [2.0, 3.05], unknownDy: -0.6, unknownDx: -0.5, doorLabel: [3.3, -0.35],
    cam: { code: [-2.05, 1.25, 10.6], start: 15, wide: [0, 0, 21.5], door: [1.2, 0.9, 11.8], log: [0, -1.2, 12.6] },
    log: { c: [0, -1.05], w: 6.6, h: 7.9, title: [0.35, 0.45], tabs: [0.35, 1.05], tabSize: 0.3, rows: [0.3, 1.5, 6.0, 3.5, 7], font: 0.29, hist: [0.45, 5.65, 5.7, 1.15], cap: [3.3, 7.3], capSize: 0.36 },
  },
};

export async function create({ canvas, THREE, reduced }) {
  try { await Promise.all([document.fonts.load(`600 40px ${SANS}`), document.fonts.load(`400 40px ${SANS}`), document.fonts.load(`400 40px ${MONO}`), document.fonts.load(`600 40px ${MONO}`)]); } catch (e) { /* system fallbacks */ }
  const rnd = prng(40417), renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b1420, 1); renderer.autoClear = false;
  const trash = [], keep = (x) => { trash.push(x); return x; };
  const unit = keep(new THREE.PlaneGeometry(1, 1));

  // ---- 2D pen: draw into a canvas texture in world units (origin top-left, y down) ----
  const texOf = (w, h, k, draw) => {
    const c = document.createElement('canvas'); c.width = Math.max(2, Math.ceil(w * k)); c.height = Math.max(2, Math.ceil(h * k));
    const x = c.getContext('2d'); x.lineCap = 'round'; x.lineJoin = 'round';
    const pen = {
      x, k,
      rr(px, py, pw, ph, r, o = {}) { x.beginPath(); x.roundRect(px * k, py * k, pw * k, ph * k, r * k); if (o.fill) { x.fillStyle = o.fill; x.fill(); } if (o.stroke) { x.strokeStyle = o.stroke; x.lineWidth = (o.lw || 0.045) * k; x.setLineDash(o.dash ? o.dash.map((d) => d * k) : []); x.stroke(); x.setLineDash([]); } },
      line(pts, o = {}) { x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a * k, b * k) : x.moveTo(a * k, b * k))); x.strokeStyle = o.stroke || C.ink; x.lineWidth = (o.lw || 0.045) * k; x.setLineDash(o.dash ? o.dash.map((d) => d * k) : []); x.stroke(); x.setLineDash([]); },
      circle(cx, cy, r, o = {}) { x.beginPath(); x.arc(cx * k, cy * k, r * k, 0, Math.PI * 2); if (o.fill) { x.fillStyle = o.fill; x.fill(); } if (o.stroke) { x.strokeStyle = o.stroke; x.lineWidth = (o.lw || 0.045) * k; x.setLineDash(o.dash ? o.dash.map((d) => d * k) : []); x.stroke(); x.setLineDash([]); } },
      text(s, px, py, o = {}) { x.font = `${o.weight || 400} ${(o.size || 0.46) * k}px ${o.mono ? MONO : SANS}`; x.fillStyle = o.color || C.ink; x.textAlign = o.align || 'left'; x.textBaseline = o.base || 'middle'; x.fillText(s, px * k, py * k); return x.measureText(s).width / k; },
      measure(s, o = {}) { x.font = `${o.weight || 400} ${(o.size || 0.46) * k}px ${o.mono ? MONO : SANS}`; return x.measureText(s).width / k; },
      hatch(px, py, pw, ph) { // design.md section 5: outline at 35%, diagonal hatching at 18%, never a value
        x.save(); x.beginPath(); x.roundRect(px * k, py * k, pw * k, ph * k, 0.05 * k); x.clip();
        x.strokeStyle = 'rgba(244,241,232,0.18)'; x.lineWidth = 0.025 * k; const step = 0.09;
        for (let s = -ph; s < pw + ph; s += step) { x.beginPath(); x.moveTo((px + s) * k, (py + ph) * k); x.lineTo((px + s + ph) * k, py * k); x.stroke(); }
        x.restore(); x.beginPath(); x.roundRect(px * k, py * k, pw * k, ph * k, 0.05 * k); x.strokeStyle = 'rgba(244,241,232,0.35)'; x.lineWidth = 0.022 * k; x.stroke(); },
    };
    draw(pen, w, h);
    const tx = keep(new THREE.CanvasTexture(c)); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; tx.minFilter = THREE.LinearMipmapLinearFilter; tx.generateMipmaps = true; return tx;
  };
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -50, 50);
  let order = 0;
  const plane = (tex, w, h, parent = scene) => { const m = new THREE.Mesh(unit, keep(new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }))); m.scale.set(w, h, 1); m.renderOrder = order++; m.userData.w = w; m.userData.h = h; parent.add(m); return m; };
  const block = (w, h, k, draw, parent) => plane(texOf(w, h, k, draw), w, h, parent);
  const show = (m, x, y, op, s = 1) => { m.visible = op > 0.003; m.position.set(x, y, 0); m.scale.set(m.userData.w * s, m.userData.h * s, 1); m.material.opacity = clamp(op); };

  // ---- ground: navy gradient and a faint dot grid that moves at 0.6 of the blocks (parallax) ----
  const bgU = { uRes: { value: new THREE.Vector2(1280, 720) }, uCam: { value: new THREE.Vector2() }, uPx: { value: 50 }, uRef: { value: 50 } };
  const bg = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: /* glsl */`
      uniform vec2 uRes, uCam; uniform float uPx, uRef;
      void main(){
        vec2 p = gl_FragCoord.xy - 0.5 * uRes;
        float r = length(p / uRes.y);
        vec3 c = mix(vec3(0.071, 0.149, 0.227), vec3(0.043, 0.078, 0.125), smoothstep(0.05, 0.95, r));
        float s = uRef * pow(uPx / uRef, 0.6);          // grid scale grows at 0.6 of the camera zoom
        vec2 g = p / s + uCam * 0.6; float sp = 0.7;
        vec2 f = (fract(g / sp + 0.5) - 0.5) * sp * s;   // pixel offset from the nearest dot
        float d = smoothstep(1.7, 0.6, length(f));
        c += vec3(0.957, 0.945, 0.91) * d * 0.075;
        gl_FragColor = vec4(c, 1.0);
      }` })));
  bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);

  const build = (portrait) => {
    const L = portrait ? LAYOUT.port : LAYOUT.land, root = new THREE.Group(); root.visible = false; scene.add(root);
    const o = {};
    // ---- page: a browser window with the door on its right edge ----
    {
      const [cx, cy, w, h] = L.page;
      o.page = block(w + 0.2, h + 0.2, 70, (p) => {
        p.rr(0.1, 0.1, w, h, 0.12, { stroke: C.ink, fill: 'rgba(11,20,32,0.55)' });
        p.line([[0.1, 0.85], [w + 0.1, 0.85]], { stroke: 'rgba(244,241,232,0.5)', lw: 0.035 });
        [0.45, 0.75, 1.05].forEach((x) => p.circle(x, 0.47, 0.08, { stroke: 'rgba(244,241,232,0.55)', lw: 0.03 }));
        p.text(P.page, 1.45, 0.46, { size: 0.5, weight: 600 });
      }, root); o.pageAt = [cx, cy];
    }
    // ---- the code card: five lines, two lit (each lit line tinted in its world's colour, dashed for twin) ----
    {
      const [cx, cy, w, h] = L.code, lines = P.code.slice(0, 6), lh = h / (lines.length + 1), fs = Math.min(0.24, (w - 0.3) / 42 / 0.6);
      const draw = (litK) => (p) => {
        p.rr(0.03, 0.03, w - 0.06, h - 0.06, 0.12, { stroke: 'rgba(244,241,232,0.4)', fill: C.navy2, lw: 0.03 });
        lines.forEach((ln, i) => {
          const y = lh * (i + 1);
          const lit = litK && ln.lit, col = ln.lit === 'twin' ? C.teal : C.amber;
          if (lit) {
            p.rr(0.08, y - lh * 0.42, w - 0.16, lh * 0.84, 0.06, { fill: ln.lit === 'twin' ? 'rgba(95,208,197,0.12)' : 'rgba(255,200,87,0.12)' });
            p.rr(0.08, y - lh * 0.42, w - 0.16, lh * 0.84, 0.06, { stroke: col, lw: 0.022, dash: ln.lit === 'twin' ? [0.07, 0.06] : null });
            p.line([[0.1, y - lh * 0.4], [0.1, y + lh * 0.4]], { stroke: col, lw: 0.035, dash: ln.lit === 'twin' ? [0.07, 0.06] : null });
          }
          p.text(ln.text, 0.18, y, { mono: true, size: fs, color: lit ? C.ink : (litK ? 'rgba(244,241,232,0.62)' : 'rgba(244,241,232,0.85)'), weight: lit ? 600 : 400 });
        });
      };
      o.codeBlank = block(w, h, 120, (p) => { // the wide shot keeps the card but drops the words: code is read only in the close-up
        p.rr(0.03, 0.03, w - 0.06, h - 0.06, 0.12, { stroke: 'rgba(244,241,232,0.4)', fill: C.navy2, lw: 0.03 });
        lines.forEach((ln, i) => { const y = lh * (i + 1), col = ln.lit === 'twin' ? C.teal : ln.lit ? C.amber : 'rgba(244,241,232,0.45)'; p.line([[0.3, y], [0.3 + ln.text.length * fs * 0.6, y]], { stroke: col, lw: 0.09, dash: ln.lit === 'twin' ? [0.18, 0.12] : null }); });
      }, root);
      o.code = block(w, h, 330, draw(false), root); o.codeLit = lines.map((ln, i) => (ln.lit ? block(w, h, 330, (p) => {
        const y = lh * (i + 1), col = ln.lit === 'twin' ? C.teal : C.amber;
        p.rr(0.08, y - lh * 0.42, w - 0.16, lh * 0.84, 0.06, { fill: C.navy2 });
        p.rr(0.08, y - lh * 0.42, w - 0.16, lh * 0.84, 0.06, { fill: ln.lit === 'twin' ? 'rgba(95,208,197,0.12)' : 'rgba(255,200,87,0.12)' });
        p.rr(0.08, y - lh * 0.42, w - 0.16, lh * 0.84, 0.06, { stroke: col, lw: 0.022, dash: ln.lit === 'twin' ? [0.07, 0.06] : null });
        p.line([[0.1, y - lh * 0.4], [0.1, y + lh * 0.4]], { stroke: col, lw: 0.035, dash: ln.lit === 'twin' ? [0.07, 0.06] : null });
        p.text(ln.text, 0.18, y, { mono: true, size: fs, color: C.ink, weight: 600 });
      }, root) : null));
      o.codeAt = [cx, cy]; o.codeW = w;
    }
    // ---- the door on the page edge, and the switch beside it ----
    o.door = block(1.0, 1.6, 160, (p) => { p.rr(0.15, 0.1, 0.7, 1.4, 0.08, { stroke: C.ink, fill: C.navy, lw: 0.05 }); p.circle(0.68, 0.82, 0.05, { fill: C.ink }); }, root);
    o.doorLit = block(1.0, 1.6, 160, (p) => { p.rr(0.15, 0.1, 0.7, 1.4, 0.08, { fill: 'rgba(244,241,232,0.16)', stroke: C.ink, lw: 0.07 }); }, root);
    o.doorLabel = block(4.4, 0.8, 120, (p, w, h) => (p.rr(0.45, 0.06, w - 0.9, h - 0.12, 0.12, { fill: 'rgba(11,20,32,0.9)' }), p.text(P.doorLabel, w / 2, h / 2, { mono: true, size: 0.5, align: 'center', color: 'rgba(244,241,232,0.85)' })), root);
    o.pivot = block(0.5, 0.5, 160, (p) => p.circle(0.25, 0.25, 0.14, { stroke: C.ink, fill: C.navy, lw: 0.045 }), root);
    const lever = (col, dash) => block(0.8, 0.16, 200, (p) => { p.line([[0.08, 0.08], [0.64, 0.08]], { stroke: col, lw: 0.07, dash }); p.circle(0.68, 0.08, 0.07, { fill: col }); }, root);
    o.leverUp = lever(C.amber); o.leverDn = lever(C.teal, [0.11, 0.09]);
    // ---- the two worlds: real AWS (ink box, live doors amber solid, others frosted) and the glass twin ----
    const N = Math.min(6, P.services.length);
    const slotOf = (i) => { const [c, r] = L.slots6[i]; return [COLX[c], ROWY[r]]; };
    const tSlot = (i) => { const k = (i - P.target + N) % N; return L.twinRight ? BOX_W - 0.9 - k * TDOOR_DX : 0.9 + k * TDOOR_DX; };
    o.real = block(BOX_W + 0.2, BOX_H + 0.2, 64, (p) => {
      const ox = 0.1, oy = 0.1;
      p.rr(ox, oy, BOX_W, BOX_H, 0.14, { stroke: 'rgba(244,241,232,0.7)', fill: 'rgba(14,30,46,0.97)' });
      p.text(P.real, ox + 0.35, oy + 0.45, { size: 0.6, weight: 600 });
      P.services.slice(0, N).forEach((s, i) => {
        const [dx, dy] = slotOf(i), x = ox + dx, y = oy + dy + 0.25;
        if (s.live) p.rr(x - 0.25, y - 0.36, 0.5, 0.72, 0.06, { fill: 'rgba(255,200,87,0.12)', stroke: C.amber, lw: 0.05 });
        else { p.rr(x - 0.25, y - 0.36, 0.5, 0.72, 0.06, { fill: 'rgba(244,241,232,0.07)', stroke: 'rgba(244,241,232,0.4)', lw: 0.035 }); for (let j = 0; j < 3; j++) p.line([[x - 0.15 + j * 0.12, y + 0.22], [x + 0.03 + j * 0.12, y - 0.22]], { stroke: 'rgba(244,241,232,0.25)', lw: 0.02 }); }
        p.text(s.name, x + 0.45, y, { size: 0.52, color: s.live ? C.ink : 'rgba(244,241,232,0.72)' });
      });
    }, root);
    // the glass twin: the same doors, dashed teal, in a browser window; names are left to the real ring above
    o.twin = block(BOX_W + 0.2, TWIN_H + 0.2, 64, (p) => {
      const ox = 0.1, oy = 0.1;
      p.rr(ox, oy, BOX_W, TWIN_H, 0.14, { fill: 'rgba(95,208,197,0.08)' });
      p.rr(ox, oy, BOX_W, TWIN_H, 0.14, { stroke: C.teal, dash: [0.16, 0.12] });
      p.line([[ox, oy + 0.85], [ox + BOX_W, oy + 0.85]], { stroke: 'rgba(95,208,197,0.6)', lw: 0.03, dash: [0.16, 0.12] });
      [0.35, 0.62, 0.89].forEach((x) => p.circle(ox + x, oy + 0.43, 0.07, { stroke: 'rgba(95,208,197,0.7)', lw: 0.028 }));
      p.text(P.twin, ox + 1.2, oy + 0.44, { size: 0.6, weight: 600, color: C.teal });
      for (let i = 0; i < N; i++) { const x = ox + tSlot(i), y = oy + TDOOR_Y; p.rr(x - 0.25, y - 0.36, 0.5, 0.72, 0.06, { fill: 'rgba(95,208,197,0.1)' }); p.rr(x - 0.25, y - 0.36, 0.5, 0.72, 0.06, { stroke: C.teal, dash: [0.09, 0.07], lw: 0.045 }); }
    }, root);
    { const [dx, dy] = slotOf(P.target); o.realDoor = [L.real[0] - BOX_W / 2 + dx, L.real[1] + BOX_H / 2 - dy - 0.25]; }
    o.twinDoor = [L.twin[0] - BOX_W / 2 + tSlot(P.target), L.twin[1] + TWIN_H / 2 - TDOOR_Y];
    o.realPath = L.path(o.realDoor, true); o.twinPath = L.path(o.twinDoor, false);
    // ---- the two paths from the switch: amber solid to AWS, teal dashed to the twin ----
    const pathMesh = (pts, col, dash) => {
      const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]), x0 = Math.min(...xs) - 0.2, y1 = Math.max(...ys) + 0.2, w = Math.max(...xs) - x0 + 0.2, h = y1 - Math.min(...ys) + 0.2;
      const m = block(w, h, 70, (p) => p.line(pts.map(([a, b]) => [a - x0, y1 - b]), { stroke: col, lw: 0.05, dash }), root); m.userData.at = [x0 + w / 2, y1 - h / 2]; return m;
    };
    o.realLine = pathMesh(o.realPath, C.amber); o.twinLine = pathMesh(o.twinPath, C.teal, [0.16, 0.12]);
    // ---- moving things: envelope, answer cards, '=' ----
    const envDraw = (label, k = 1) => (p, w, h) => { p.rr(0.05, 0.05, w - 0.1, h - 0.1, 0.05, { stroke: C.ink, fill: C.navy, lw: 0.04 }); p.line([[0.07, 0.08], [w / 2, h * 0.55], [w - 0.07, 0.08]], { stroke: C.ink, lw: 0.035 }); if (label) p.text(label, w / 2, h * 0.76, { mono: true, size: 0.15 * k, align: 'center', weight: 600 }); };
    o.env = block(0.8, 0.54, 180, envDraw(P.request));
    root.add(o.env);
    const cardDraw = (col, dash) => (p, w, h) => {
      p.rr(0.05, 0.05, w - 0.1, h - 0.1, 0.1, { fill: C.navy2 });
      p.rr(0.05, 0.05, w - 0.1, h - 0.1, 0.1, { fill: col === C.amber ? 'rgba(255,200,87,0.1)' : 'rgba(95,208,197,0.08)', stroke: col, lw: 0.05, dash });
      p.text(P.answer, 0.25, 0.45, { mono: true, size: 0.54, weight: 600 });
      [0.86, 1.12].forEach((y, i) => p.line([[0.27, y], [0.27 + (i ? 1.2 : 1.7), y]], { stroke: 'rgba(244,241,232,0.45)', lw: 0.05 }));
    };
    o.cardA = block(2.4, 1.45, 130, cardDraw(C.amber), root); o.cardB = block(2.4, 1.45, 130, cardDraw(C.teal, [0.12, 0.09]), root);
    o.eq = block(0.8, 0.8, 120, (p, w, h) => p.text('=', w / 2, h / 2, { size: 0.8, align: 'center', weight: 600 }), root);
    // ---- quirk chips: copied from AWS (amber solid) into the twin (teal dashed) ----
    o.chips = P.quirks.slice(0, 2).map((q) => {
      const tmp = texOf(1, 1, 100, () => {}), cw = 0.8 + q.length * 0.6 * 0.5;
      void tmp;
      const chip = (col, dash, fill) => block(cw, 0.92, 130, (p, w, h) => { p.rr(0.05, 0.05, w - 0.1, h - 0.1, 0.4, { fill: C.navy }); p.rr(0.05, 0.05, w - 0.1, h - 0.1, 0.4, { fill, stroke: col, lw: 0.045, dash }); p.text(q, w / 2, h / 2 + 0.02, { mono: true, size: 0.5, align: 'center' }); }, root);
      return { a: chip(C.amber, null, 'rgba(255,200,87,0.12)'), b: chip(C.teal, [0.12, 0.09], 'rgba(95,208,197,0.12)') };
    });
    // ---- the guard: an unknown call, a coral bar, 501 ----
    o.uEnv = block(0.8, 0.54, 180, envDraw('?'), root);
    o.uTag = block(4.2, 0.6, 130, (p, w, h) => p.text(P.unknown, w / 2, h / 2, { mono: true, size: 0.32, align: 'center', color: 'rgba(244,241,232,0.85)' }), root);
    o.bar = block(0.34, 2.0, 160, (p) => p.rr(0.07, 0.07, 0.2, 1.86, 0.06, { fill: C.coral }), root);
    o.cross = block(0.7, 0.7, 160, (p) => { p.line([[0.15, 0.15], [0.55, 0.55]], { stroke: C.coral, lw: 0.08 }); p.line([[0.55, 0.15], [0.15, 0.55]], { stroke: C.coral, lw: 0.08 }); }, root);
    const pill = (s, col, size, mono = true) => { const tw = s.length * size * 0.62 + 0.6; return block(tw, size * 1.9, 130, (p, w, h) => { p.rr(0.04, 0.04, w - 0.08, h - 0.08, 0.12, { fill: 'rgba(11,20,32,0.92)' }); p.text(s, w / 2, h / 2 + 0.01, { mono, size, align: 'center', color: col, weight: 600 }); }, root); };
    o.guardLabel = pill(P.guard, C.coral, 0.42); o.noLeak = pill(P.noLeak, C.ink, 0.36);
    // ---- the twin's log ----
    const G = L.log, [lx, ly] = G.c, gx0 = lx - G.w / 2, gy0 = ly + G.h / 2; // top-left in world
    const lp = (x, y) => [gx0 + x, gy0 - y]; o.lp = lp; o.G = G;
    o.logPanel = block(G.w + 0.2, G.h + 0.2, 90, (p, w, h) => {
      p.rr(0.1, 0.1, G.w, G.h, 0.14, { fill: C.navy });
      p.rr(0.1, 0.1, G.w, G.h, 0.14, { fill: 'rgba(95,208,197,0.08)', stroke: C.teal, dash: [0.16, 0.12] });
      p.text(P.log, 0.1 + G.title[0], 0.1 + G.title[1], { size: G.tabSize + 0.04, weight: 600, color: C.teal });
      const [hx, hy, hw, hh] = G.hist; p.line([[0.1 + hx, 0.1 + hy + hh], [0.1 + hx + hw, 0.1 + hy + hh]], { stroke: 'rgba(244,241,232,0.5)', lw: 0.03 });
      p.text('visitors', 0.1 + hx, 0.1 + hy - 0.28, { size: G.tabSize * 0.95, color: 'rgba(244,241,232,0.7)' });
    }, root);
    o.tabs = []; {
      let tx = G.tabs[0];
      for (const pk of P.packs) {
        const s = G.tabSize, tw = pk.name.length * s * 0.6 + 0.5;
        const mk = (on) => block(tw, s * 2, 140, (p, w, h) => { if (on) { p.rr(0.03, 0.03, w - 0.06, h - 0.06, s * 0.9, { fill: 'rgba(95,208,197,0.14)', stroke: C.teal, lw: 0.035, dash: [0.08, 0.06] }); } p.text(pk.name, w / 2, h / 2 + 0.01, { mono: true, size: s, align: 'center', color: on ? C.ink : 'rgba(244,241,232,0.5)', weight: on ? 600 : 400 }); }, root);
        o.tabs.push({ off: mk(false), on: mk(true), at: lp(tx + tw / 2, G.tabs[1]) }); tx += tw + 0.12;
      }
    }
    o.caps = P.packs.map((pk) => block(G.w * 0.6, G.capSize * 1.8, 130, (p, w, h) => p.text(pk.caption, w / 2, h / 2, { size: G.capSize, align: 'center', weight: 600 }), root));
    // rows: deterministic synthetic traffic, one texture each; the source is always a hatched placeholder bar
    const [rx, ry, rw, rh, rn] = G.rows, rowH = rh / rn; o.rowH = rowH; o.rows = [];
    P.packs.forEach((pk, pi) => {
      const t0 = T.packs[pi], t1 = pi + 1 < P.packs.length ? T.packs[pi + 1] : T.end + 1;
      let k = 0;
      for (let t = t0 + 0.15; t < t1 - 0.04; t += pk.every, k++) {
        const jt = 0, path = pk.paths[Math.floor(rnd() * pk.paths.length)], attack = pi === 1;
        const tex = texOf(rw, rowH, 150, (p, w, h) => {
          const f = G.font;
          p.text(pk.label, 0.05, h / 2, { mono: true, size: f, color: attack ? C.ink : 'rgba(244,241,232,0.6)', weight: attack ? 600 : 400 });
          const bx = 0.05 + 6 * f * 0.6; p.hatch(bx, h / 2 - f * 0.32, 1.1, f * 0.62);
          p.text(path, bx + 1.3, h / 2, { mono: true, size: f, color: attack ? C.ink : 'rgba(244,241,232,0.85)' });
        });
        if (t + jt <= T.end + 0.5) o.rows.push({ t: t + jt, slide: Math.min(0.12, pk.every * 0.85), attack, mesh: plane(tex, rw, rowH, root) });
      }
    });
    o.rows.sort((a, b) => a.t - b.t); o.rowX = rx + rw / 2; o.rowY0 = ry; o.rowN = rn;
    // histogram bars: plain (ink 45%) and attack (hatched, the same single source)
    const hatchTex = texOf(1, 4, 120, (p) => p.hatch(0.02, 0.02, 0.96, 3.96));
    o.nb = 24; o.bars = [];
    for (let i = 0; i < o.nb; i++) {
      const plain = new THREE.Mesh(unit, keep(new THREE.MeshBasicMaterial({ color: 0xf4f1e8, transparent: true, opacity: 0.45, depthTest: false, depthWrite: false, toneMapped: false }))); plain.renderOrder = order++; root.add(plain);
      const att = new THREE.Mesh(unit, keep(new THREE.MeshBasicMaterial({ map: hatchTex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }))); att.renderOrder = order++; root.add(att);
      o.bars.push({ plain, att });
    }
    // order: things drawn later sit on top
    for (const m of [o.realLine, o.twinLine]) m.renderOrder = -5;
    o.twin.renderOrder = -4; o.real.renderOrder = -3;
    o.env.renderOrder = 500; o.uEnv.renderOrder = 501; o.uTag.renderOrder = 502; o.bar.renderOrder = 503; o.cross.renderOrder = 504; o.guardLabel.renderOrder = 505; o.noLeak.renderOrder = 506;
    o.chips.forEach((c, i) => { c.a.renderOrder = 520 + i * 2; c.b.renderOrder = 521 + i * 2; });
    o.logPanel.renderOrder = 600; o.tabs.forEach((tb, i) => { tb.off.renderOrder = 601 + i; tb.on.renderOrder = 611 + i; }); o.caps.forEach((c, i) => { c.renderOrder = 620 + i; });
    o.rows.forEach((r, i) => { r.mesh.renderOrder = 700 + i; }); o.bars.forEach((b, i) => { b.plain.renderOrder = 800 + i * 2; b.att.renderOrder = 801 + i * 2; });
    o.root = root; o.L = L; return o;
  };
  const sets = { land: build(false), port: build(true) };

  // ---- frame overlay: badge top left, 'synthetic data' top right ----
  const over = new THREE.Scene(), ocam = new THREE.OrthographicCamera(0, 1280, 720, 0, -1, 1);
  const otex = (w, h, draw) => { const m = plane(texOf(w, h, 2, draw), w, h, over); return m; };
  const badge = otex(184, 46, (p, w, h) => { p.rr(2, 2, w - 4, h - 4, 21, { stroke: C.teal, lw: 2.5, dash: [9, 6], fill: 'rgba(11,20,32,0.7)' }); p.text(P.badge, w / 2, h / 2 + 1, { size: 25, weight: 600, align: 'center', color: C.teal }); });
  const corner = otex(240, 46, (p, w, h) => p.text(P.corner, w - 2, h / 2 + 1, { size: 26, weight: 600, align: 'right', color: C.teal }));

  // ---- the camera: in, hold, a slow pull out, in to the door, across to the log; one continuous move ----
  const camAt = (L, t) => {
    const c = L.cam, keys = [[0, ...c.code.slice(0, 2), c.start], [T.land, ...c.code], [T.pullOut, ...c.code], [T.pullOut + T.pullDur, ...c.wide], [T.doorIn, ...c.wide], [T.doorIn + 0.8, ...c.door], [T.logIn, ...c.door], [T.logIn + 0.8, ...c.log]];
    let i = 0; while (i < keys.length - 1 && t > keys[i + 1][0]) i++;
    if (i >= keys.length - 1) return keys[keys.length - 1].slice(1);
    const [ta, xa, ya, ha] = keys[i], [tb, xb, yb, hb] = keys[i + 1], k = cubic((t - ta) / (tb - ta));
    return [mix(xa, xb, k), mix(ya, yb, k), Math.exp(mix(Math.log(ha), Math.log(hb), k))];
  };
  // How much each zoom target is in focus (non-targets fade to 25% by landing).
  const focus = (t) => ({
    code: t < T.pullOut ? mix(0.3, 1, cubic(t / T.land)) : 1 - win(t, T.pullOut, T.pullDur * 0.6),
    door: win(t, T.doorIn, 0.8) * (1 - win(t, T.logIn, 0.8)),
    log: win(t, T.logIn, 0.8),
  });

  const along = (pts, k) => { // point at fraction k of a polyline's length
    const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); tot += l; }
    let d = clamp(k) * tot; for (let i = 0; i < seg.length; i++) { if (d <= seg[i] || i === seg.length - 1) { const f = seg[i] ? d / seg[i] : 0; return [mix(pts[i][0], pts[i + 1][0], clamp(f)), mix(pts[i][1], pts[i + 1][1], clamp(f))]; } d -= seg[i]; }
    return pts[pts.length - 1];
  };

  function draw(t, w, h, still) {
    const portrait = h > w, o = portrait ? sets.port : sets.land, L = o.L;
    sets.land.root.visible = !portrait; sets.port.root.visible = portrait;
    const [cx, cy, H] = still ? L.cam.wide : camAt(L, t), W = H * w / h;
    camera.left = cx - W / 2; camera.right = cx + W / 2; camera.top = cy + H / 2; camera.bottom = cy - H / 2; camera.updateProjectionMatrix();
    bgU.uRes.value.set(w, h); bgU.uCam.value.set(cx, cy); bgU.uPx.value = h / H; bgU.uRef.value = h / L.cam.wide[2];
    const f = still ? { code: 0, door: 0, log: 0 } : focus(t);
    const dim = (tags) => { let d = 0; for (const k of ['code', 'door', 'log']) if (!tags.includes(k)) d = Math.max(d, f[k]); return 1 - 0.75 * d; };
    const dBase = dim([]), dCode = dim(['code']), dDoor = dim(['door']), dLog = dim(['log']);

    // page, code, door
    show(o.page, o.pageAt[0], o.pageAt[1], dBase);
    const words = still ? 0 : clamp(f.code * 1.3);
    show(o.codeBlank, o.codeAt[0], o.codeAt[1], dCode * (1 - words));
    show(o.code, o.codeAt[0], o.codeAt[1], dCode * words);
    o.codeLit.forEach((m, i) => { if (!m) return; const lt = P.code[i].lit === 'twin' ? T.lit[0] : T.lit[1]; show(m, o.codeAt[0], o.codeAt[1], (still ? 1 : win(t, lt, 0.35)) * dCode * words); });
    const [dx, dy] = L.door, [sx, sy] = L.sw;
    // which world is selected: up (live) until the flip, then down (twin)
    const flip = still ? 1 : win(t, T.flip, 0.2);
    const passing = still ? 0 : Math.max(clamp(1 - Math.abs(t - (T.live + 0.18)) / 0.18), clamp(1 - Math.abs(t - (T.twinRun + 0.18)) / 0.18), clamp(1 - Math.abs(t - (T.live + T.run + T.back * 0.82)) / 0.15), clamp(1 - Math.abs(t - (T.twinRun + T.run + T.back * 0.82)) / 0.15));
    show(o.door, dx, dy, Math.max(dBase, dDoor)); show(o.doorLit, dx, dy, passing * dBase);
    show(o.doorLabel, ...L.doorLabel, dBase * (1 - f.door) * 0.9);
    show(o.pivot, sx, sy, Math.max(dBase, dDoor));
    const ang = mix(0.75, -0.75, flip);
    for (const [m, op] of [[o.leverUp, 1 - flip], [o.leverDn, flip]]) { show(m, sx + Math.cos(ang) * 0.34, sy + Math.sin(ang) * 0.34, op * Math.max(dBase, dDoor)); m.rotation.z = ang; }

    // worlds: the twin unfolds out of the real one as the map doubles
    const reveal = still ? 1 : win(t, T.pullOut + 0.5, 0.9), twinOpen = still ? 1 : win(t, T.twinDraw, 0.5);
    show(o.real, L.real[0], L.real[1], reveal * dBase);
    show(o.twin, L.twin[0], mix(L.real[1], L.twin[1], twinOpen), twinOpen * (1 - f.log * 0.6) * dBase);
    const liveOn = still ? 0.55 : (t < T.flip ? 1 : 0.5), twinOn = still ? 0.9 : (t < T.flip ? 0.5 : 1);
    show(o.realLine, ...o.realLine.userData.at, reveal * liveOn * Math.max(dBase, dDoor * 0.6));
    show(o.twinLine, ...o.twinLine.userData.at, win(t, T.twinDraw + 0.35, 0.3) * (still ? 1 : 1) * twinOn * Math.max(dBase, dDoor * 0.6));

    // the envelope out and the answer card back, once to each world
    const startPt = [o.codeAt[0] + o.codeW / 2 - 0.3, dy];
    const runs = [[T.live, o.realPath, o.cardA, L.slots[0]], [T.twinRun, o.twinPath, o.cardB, L.slots[1]]];
    o.env.visible = false;
    let envShown = false;
    runs.forEach(([t0, path, card, slot]) => {
      const full = [startPt, [dx, dy], ...path];
      const k = (t - t0) / T.run;
      if (!still && k >= 0 && k <= 1) { const [ex, ey] = along(full, cubic(k)); show(o.env, ex, ey, clamp(k * 6) * clamp((1 - k) * 8)); envShown = true; }
      const kb = still ? 2 : (t - t0 - T.run) / T.back;
      if (kb < 0) { card.visible = false; return; }
      const back = [...full.slice(1).reverse()];
      if (kb <= 1) { const [ex, ey] = along(back, cubic(kb)); show(card, ex, ey, clamp(kb * 6) * dBase, 0.36); }
      else { const kp = cubic((kb - 1) / 0.5), [ax, ay] = back[back.length - 1]; show(card, mix(ax, slot[0], kp), mix(ay, slot[1], kp), dBase, mix(0.36, 1, kp)); }
    });
    if (!envShown) o.env.visible = false;
    show(o.eq, (L.slots[0][0] + L.slots[1][0]) / 2, L.slots[0][1], (still ? 1 : win(t, T.twinRun + T.run + T.back + 0.45, 0.3)) * dBase);

    // quirk chips: from AWS down into the twin, solid amber turning to teal dashed on the way
    o.chips.forEach((c, i) => {
      const k = still ? -1 : (t - T.quirks[i]) / T.quirkDur;
      if (k < 0 || k > 1.25) { c.a.visible = c.b.visible = false; return; }
      const y = mix(L.chip[1], L.chip[2], cubic(k)), x = L.chip[0], op = clamp(k * 5) * clamp((1.25 - k) * 4), turn = cubic((k - 0.3) / 0.35);
      show(c.a, x, y, op * (1 - turn)); show(c.b, x, y, op * turn);
    });

    // the guard: an unknown call stops at the door
    const ku = still ? 1 : (t - T.call) / (T.hit - T.call), hitK = still ? 1 : t - T.hit;
    let ux = null;
    if (!still && ku >= 0) {
      if (ku < 1) ux = mix(startPt[0] - 0.6, dx - 0.55, cubic(ku));
      else ux = dx - 0.55 - 0.7 * cubic(hitK / 0.35) + Math.sin(hitK * 40) * 0.06 * Math.exp(-hitK * 8);
    }
    const uOp = ux === null ? 0 : clamp(ku * 5) * (1 - win(t, T.logIn - 0.4, 0.4));
    if (ux !== null) { show(o.uEnv, ux, dy, uOp * mix(1, 0.55, clamp(hitK * 3))); show(o.uTag, ux + L.unknownDx, dy + L.unknownDy, uOp); } else { o.uEnv.visible = o.uTag.visible = false; }
    const guardOp = (still ? 1 : win(t, T.hit - 0.12, 0.12)) * (1 - win(t, T.logIn + 0.2, 0.5));
    show(o.bar, dx + 0.02, dy, guardOp, still ? 1 : mix(1.25, 1, win(t, T.hit - 0.12, 0.25)));
    show(o.cross, ux === null ? dx - 0.9 : ux, dy, still ? 0 : win(t, T.hit + 0.25, 0.2) * uOp);
    show(o.guardLabel, ...L.guard, (still ? 1 : win(t, T.hit + 0.1, 0.3)) * guardOp);
    show(o.noLeak, ...L.noLeak, still ? 0 : win(t, T.noLeak, 0.4) * (1 - win(t, T.logIn + 0.2, 0.5)));

    // the twin's log
    const G = o.G, logOp = still ? 0 : win(t, T.logIn + 0.3, 0.5);
    show(o.logPanel, G.c[0], G.c[1], logOp);
    let pk = 0; for (let i = 0; i < P.packs.length; i++) if (t >= T.packs[i]) pk = i;
    const packK = (i) => (t >= T.packs[i] ? win(t, T.packs[i], 0.25) : 0) * (i + 1 < P.packs.length ? 1 - win(t, T.packs[i + 1], 0.25) : 1);
    o.tabs.forEach((tb, i) => { const on = packK(i); show(tb.off, ...tb.at, logOp * (1 - on)); show(tb.on, ...tb.at, logOp * on); });
    o.caps.forEach((c, i) => show(c, ...o.lp(G.cap[0], G.cap[1]), logOp * packK(i)));
    const ry = G.rows[1];
    const arrivals = o.rows.map((r) => (still ? 0 : cubic((t - r.t) / r.slide)));
    let above = 0; // rows pushed up by everything that arrived after them
    for (let i = o.rows.length - 1; i >= 0; i--) {
      const r = o.rows[i], a = arrivals[i];
      if (a <= 0) { r.mesh.visible = false; continue; }
      const slot = above; above += a;
      const y = ry + (o.rowN - 1) * o.rowH - slot * o.rowH + o.rowH / 2; // bottom row is the newest
      const op = logOp * a * clamp(o.rowN - 0.15 - slot) ;
      if (op <= 0.003 || y < ry) { r.mesh.visible = false; continue; }
      const [wx, wy] = o.lp(o.rowX, y); show(r.mesh, wx, wy, op);
    }
    // histogram: visitors in a trailing window, the attack's share hatched
    const [hx, hy, hw, hh] = G.hist, t0h = T.packs[0], span = T.end - t0h, bw = hw / o.nb, winS = 1.2;
    const rate = (te) => { let n = 0, a = 0; for (const r of o.rows) if (r.t <= te && r.t > te - winS) { n++; if (r.attack) a++; } return [n, a]; };
    const maxRate = winS / P.packs[2].every;
    o.bars.forEach((b, i) => {
      const te = t0h + (i + 1) * span / o.nb, tc = Math.min(te, t);
      if (still || t < t0h + i * span / o.nb) { b.plain.visible = b.att.visible = false; return; }
      const [n, a] = rate(tc), hp = (n - a) / maxRate * hh, ha = a / maxRate * hh;
      const [bx, by] = o.lp(hx + (i + 0.5) * bw, hy + hh);
      b.plain.visible = hp > 0.001 && logOp > 0.01; b.plain.position.set(bx, by + hp / 2, 0); b.plain.scale.set(bw * 0.72, Math.max(hp, 0.001), 1); b.plain.material.opacity = 0.45 * logOp;
      b.att.visible = ha > 0.001 && logOp > 0.01; b.att.position.set(bx, by + hp + ha / 2, 0); b.att.scale.set(bw * 0.72, Math.max(ha, 0.001), 1); b.att.material.opacity = logOp;
    });

    renderer.setViewport(0, 0, w, h); renderer.clear(); renderer.render(scene, camera);
    // overlay in pixels: 5% title-safe margins
    ocam.right = w; ocam.top = h; ocam.updateProjectionMatrix();
    const mx = 0.05 * w, my = 0.05 * h;
    badge.position.set(mx + 92, h - my - 23, 0); corner.position.set(w - mx - 120, h - my - 23, 0);
    renderer.render(over, ocam);
  }

  return {
    render(t, w, h) { draw(reduced ? 10.6 : clamp(t, 0, P.times.end), w, h, reduced); },
    dispose() { for (const x of trash) x.dispose(); renderer.dispose(); },
  };
}
