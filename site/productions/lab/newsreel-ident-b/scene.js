// PrompTugal.news ident B, "The signal": 3 seconds. v0.1.
// [0,0.2] the cover: a dark dotted globe from low orbit, mainland Portugal lit on it, Lisbon an amber point already
// sending its first ring, a 24-tick dial turning round it.
// [0,1.8] broadcast rings roll out from Lisbon across the globe and on into the sky as wide arcs, one every 0.42 s, the camera drifting in; a radar
// hand sweeps the dial: a 24-hour feel.
// [1.68,2.1] a blade of light sweeps across the frame and leaves the wordmark behind it.
// HIT at 2.10 s: the blade clears the last letter; Lisbon fires one big ring and the wordmark flashes on in full.
// [2.1,3.0] "AI and tech news from Portugal" rises in, the big ring rolls over the horizon.
// The outline is Natural Earth 1:50m (via ../newsreel-weather-pt/data.js); Lisbon at 38.72°N 9.14°W. Uses Inter and the
// channel's colours from ../newsreel-desk/scene.js. A lab scene component (see ../harness.js). render(t) is a pure
// function of t. Apache-2.0.

import { LAYER, loadInter } from '../newsreel-desk/scene.js';
import { DATA } from '../newsreel-weather-pt/data.js';

export const HIT = 2.1;   // seconds: the instant the wordmark resolves (for the music)
export const meta = {
  id: 'newsreel-ident-b',
  title: 'PrompTugal.news ident B: the signal',
  beat: 'Broadcast rings roll out from Lisbon across a dark globe, a 24-hour dial turns round the city, and a blade of light sweeps the PrompTugal.news wordmark into view.',
  seconds: 3,
  hit: HIT,
  sources: [
    { title: 'Mainland Portugal outline: Natural Earth 1:50m (public domain) via world-atlas 2.0.2', url: 'https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json' },
  ],
};

const { INK, AMBER, TEAL, SOFT, FONT } = LAYER;
const LABEL = 'synthetic, made by code';
const LINE = 'AI and tech news from Portugal';   // Dinis, 30 Nov 20:30: the scope is AI and tech, not all of Portugal
const LIS = [-9.14, 38.72];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const prog = (t, a, b) => clamp((t - a) / (b - a));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const outCubic = (x) => 1 - Math.pow(1 - clamp(x), 3);
const lerp = (a, b, k) => a + (b - a) * k;
const D2R = Math.PI / 180;
// rings: start times (s); the last one is the big one, fired on the hit
const RINGS = [-0.55, -0.13, 0.29, 0.71, 1.13, 1.55, HIT];
const T_SWEEP = [1.68, HIT], T_LINE = [2.25, 2.65];

export async function create({ canvas, THREE, reduced }) {
  await loadInter();
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor('#05090f', 1);
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 16 / 9, 0.01, 20);

  // the sky behind the globe: a navy gradient with a teal haze over the horizon, drawn as a full-screen quad
  const skyU = { uRes: { value: new THREE.Vector2(1280, 720) }, uHz: { value: 0.5 }, uT: { value: 0 } };
  const sky = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.ShaderMaterial({ uniforms: skyU, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }',
    fragmentShader: `uniform vec2 uRes; uniform float uHz; uniform float uT; varying vec2 vU;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec3 top = vec3(0.020, 0.035, 0.060), mid = vec3(0.043, 0.078, 0.125);
        vec3 c = mix(mid, top, smoothstep(uHz, 1.0, vU.y));
        c += vec3(0.10, 0.30, 0.32) * exp(-pow((vU.y - uHz) * 9.0, 2.0)) * 0.22;
        vec2 px = vU * uRes; float st = step(0.9965, h(floor(px / 2.0))) * smoothstep(uHz, uHz + 0.3, vU.y);   // a few stars
        c += vec3(0.6, 0.7, 0.8) * st * 0.35;
        c += (h(floor(px) + floor(uT * 24.0)) - 0.5) * 0.02;
        gl_FragColor = vec4(c, 1.0);
      }` })));
  sky.frustumCulled = false; sky.renderOrder = -1; scene.add(sky);

  // Portugal, drawn once into a small lon/lat texture the globe samples: a faint teal fill and an amber coast
  const BOX = [-10.0, 36.5, -6.0, 42.5], TW = 512, TH = 768, pc = document.createElement('canvas'); pc.width = TW; pc.height = TH;
  { const g = pc.getContext('2d'), P = ([lon, lat]) => [(lon - BOX[0]) / (BOX[2] - BOX[0]) * TW, (1 - (lat - BOX[1]) / (BOX[3] - BOX[1])) * TH];
    g.beginPath(); DATA.outline.ring.forEach((p, i) => { const [x, y] = P(p); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath();
    g.fillStyle = 'rgba(95,208,197,0.35)'; g.fill();
    g.lineJoin = 'round'; g.strokeStyle = 'rgba(255,200,87,0.35)'; g.lineWidth = 14; g.stroke(); g.strokeStyle = '#ffd98a'; g.lineWidth = 4; g.stroke(); }
  const ptTex = keep(new THREE.CanvasTexture(pc));   // sampled raw: the shader works in sRGB values

  const vec = (lon, lat) => new THREE.Vector3(Math.cos(lat * D2R) * Math.sin(lon * D2R), Math.sin(lat * D2R), Math.cos(lat * D2R) * Math.cos(lon * D2R));
  const L = vec(...LIS);
  const gU = { uT: { value: 0 }, uL: { value: L }, uRings: { value: RINGS.slice() }, uPT: { value: ptTex }, uBox: { value: new THREE.Vector4(...BOX) }, uHit: { value: 0 }, uLight: { value: new THREE.Vector3(-0.5, 0.7, 0.6).normalize() } };
  const globeMat = keep(new THREE.ShaderMaterial({ uniforms: gU,
    vertexShader: 'varying vec3 vP; varying vec3 vN; varying vec3 vV; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform float uT; uniform vec3 uL; uniform float uRings[7]; uniform sampler2D uPT; uniform vec4 uBox; uniform float uHit; uniform vec3 uLight;
      varying vec3 vP; varying vec3 vN; varying vec3 vV;
      #define PI 3.14159265
      void main(){
        vec3 n = normalize(vP);
        float lat = degrees(asin(clamp(n.y, -1.0, 1.0))), lon = degrees(atan(n.x, n.z));
        float diff = clamp(dot(vN, uLight), 0.0, 1.0), fres = pow(1.0 - clamp(dot(vN, vV), 0.0, 1.0), 3.0);
        vec3 c = vec3(0.035, 0.07, 0.11) * (0.35 + 0.9 * diff);
        // the graticule, every 10 degrees, and a field of dots every 2.5 degrees
        vec2 g = vec2(lat, lon) / 10.0, fw = fwidth(g);
        vec2 gl = smoothstep(fw * 1.2, vec2(0.0), abs(fract(g + 0.5) - 0.5));
        c += vec3(0.37, 0.82, 0.77) * max(gl.x, gl.y) * 0.10;
        vec2 dd = vec2(lat, lon * cos(radians(lat))) / 2.5; vec2 q = abs(fract(dd) - 0.5); float dot2 = 1.0 - smoothstep(0.07, 0.12, length(q));
        c += vec3(0.37, 0.82, 0.77) * dot2 * 0.16 * (0.4 + diff);
        // Portugal
        vec2 uv = vec2((lon - uBox.x) / (uBox.z - uBox.x), (lat - uBox.y) / (uBox.w - uBox.y));
        if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) { vec4 pt = texture2D(uPT, uv); c += pt.rgb * pt.a * 0.95; }
        // the rings: angular distance from Lisbon
        float d = acos(clamp(dot(n, uL), -1.0, 1.0));
        for (int i = 0; i < 7; i++) {
          float age = uT - uRings[i]; if (age < 0.0) continue;
          bool big = i == 6; float sp = big ? 1.9 : 1.15, r = age * sp * (1.0 - 0.18 * age), w = big ? 0.028 : 0.016;
          float fade = big ? exp(-age * 0.9) : exp(-age * 1.15);
          float band = exp(-pow((d - r) / w, 2.0)), trail = smoothstep(r, r - 0.18, d) * step(d, r) * 0.18;
          vec3 rc = mix(vec3(0.37, 0.82, 0.77), vec3(1.0, 0.78, 0.34), big ? 1.0 : 0.55);
          c += rc * (band * (big ? 1.6 : 1.0) + trail * band * 0.0 + trail * 0.25) * fade;
        }
        // the 24-tick dial and its sweeping hand round Lisbon
        vec3 e1 = normalize(cross(vec3(0.0, 1.0, 0.0), uL)), e2 = cross(uL, e1);
        float az = atan(dot(n, e2), dot(n, e1)), azN = fract(az / (2.0 * PI) + 1.0);
        float ringD = exp(-pow((d - 0.085) / 0.0035, 2.0));
        float tick = (1.0 - smoothstep(0.03, 0.07, abs(fract(azN * 24.0 + 0.5) - 0.5))) * smoothstep(0.088, 0.091, d) * (1.0 - smoothstep(0.104, 0.107, d));
        float hand = fract(0.25 - uT / 3.0);   // one third of a turn over the ident
        float sweep = fract(azN - hand); float wedge = exp(-sweep * 7.0) * step(d, 0.1);
        c += vec3(0.95, 0.93, 0.88) * (ringD * 0.5 + tick * 0.6);
        c += vec3(1.0, 0.78, 0.34) * wedge * 0.28;
        // Lisbon itself
        c += vec3(1.0, 0.85, 0.5) * (exp(-d * d / 0.00012) * 1.4 + exp(-d * d / 0.002) * 0.35 * (1.0 + 2.0 * uHit));
        // the atmosphere at the rim
        c += vec3(0.30, 0.75, 0.75) * fres * 0.55;
        gl_FragColor = vec4(c, 1.0);
      }` }));
  globeMat.extensions = { derivatives: true };
  const globe = new THREE.Mesh(keep(new THREE.SphereGeometry(1, 160, 120)), globeMat);
  // a thin glow shell round the globe
  const shell = new THREE.Mesh(keep(new THREE.SphereGeometry(1.03, 96, 64)), keep(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: 'varying vec3 vN; varying vec3 vV; void main(){ float f = pow(clamp(1.0 + dot(vN, vV) * 1.0, 0.0, 1.0), 6.0); gl_FragColor = vec4(vec3(0.3, 0.8, 0.78) * f * 0.12, 1.0); }' })));
  const spin = new THREE.Group(), tilt = new THREE.Group(); spin.add(globe); tilt.add(spin); tilt.add(shell); scene.add(tilt);

  const hudCv = document.createElement('canvas'), g = hudCv.getContext('2d');
  const hudTex = keep(new THREE.CanvasTexture(hudCv)); hudTex.colorSpace = THREE.SRGBColorSpace; hudTex.minFilter = THREE.LinearFilter; hudTex.generateMipmaps = false;
  const hudScene = new THREE.Scene(), hudCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  hudScene.add(new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.MeshBasicMaterial({ map: hudTex, transparent: true, depthTest: false, depthWrite: false }))));
  const font = (s, w) => `${w} ${s}px ${FONT}`;
  const tw = (s, size, w, sp = 0) => { g.font = font(size, w); g.letterSpacing = sp + 'px'; const v = g.measureText(s).width; g.letterSpacing = '0px'; return v; };
  const txt = (s, x, y, size, w, col, align = 'left', sp = 0) => { g.font = font(size, w); g.fillStyle = col; g.textAlign = align; g.letterSpacing = sp + 'px'; g.fillText(s, x, y); g.letterSpacing = '0px'; };
  const tmp = new THREE.Vector3();

  function render(t0, W, H) {
    const t = reduced ? 2.95 : clamp(t0, 0, 3);
    const port = H > W, u = Math.min(W, H) / 720;
    renderer.setSize(W, H, false); if (hudCv.width !== W || hudCv.height !== H) { hudCv.width = W; hudCv.height = H; }
    // the globe turns Lisbon towards us; Lisbon sits a little above the globe's centre line, the camera drifts in
    const lon = LIS[0] + lerp(6, -2, t / 3), elev = port ? 46 : 60;
    spin.rotation.set(0, -lon * D2R, 0); tilt.rotation.set((LIS[1] - elev) * D2R, 0, 0);
    const k = ease(t / 3), dist = lerp(port ? 1.75 : 1.55, port ? 1.6 : 1.42, k);
    cam.aspect = W / H; cam.fov = port ? 62 : 40; cam.position.set(0, port ? 1.3 : 1.22, dist); cam.lookAt(0, port ? 0.74 : 1.07, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);   // so project() below uses this frame's camera
    gU.uT.value = t; gU.uHit.value = t >= HIT ? Math.exp(-(t - HIT) / 0.25) : 0;
    // the horizon's height on screen, for the sky's haze
    tmp.set(0, 1, 0).project(cam); skyU.uRes.value.set(W, H); skyU.uHz.value = clamp(tmp.y * 0.5 + 0.5, 0, 1); skyU.uT.value = t;
    // Lisbon on screen
    tilt.updateMatrixWorld(true); tmp.copy(L).applyMatrix4(globe.matrixWorld).project(cam); const lx = (tmp.x * 0.5 + 0.5) * W, ly = (0.5 - tmp.y * 0.5) * H;

    // ---- HUD ----
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.textBaseline = 'alphabetic'; g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    // the signal leaving the globe: the same rings, continued into the sky as wide arcs centred on Lisbon
    g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < RINGS.length; i++) {
      const age = t - RINGS[i]; if (age <= 0) continue;
      const big = i === RINGS.length - 1, r = (big ? 900 : 620) * u * age * (1 - 0.12 * age), a = (big ? 0.9 : 0.7) * Math.exp(-age * (big ? 1.1 : 1.0)) * clamp(age / 0.15);
      if (a < 0.01) continue;
      g.globalAlpha = a; g.strokeStyle = big ? AMBER : TEAL; g.lineWidth = (big ? 3 : 2) * u;
      g.beginPath(); g.arc(lx, ly, r, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
    }
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    // the coordinates of the source, while the rings run
    const ca = 1 - sstep(prog(t, 1.6, 1.9));
    if (ca > 0) { g.globalAlpha = ca; g.strokeStyle = 'rgba(244,241,232,0.5)'; g.lineWidth = 1.2 * u; const ox = lx + 105 * u, oy = ly - 64 * u; g.beginPath(); g.moveTo(lx + 8 * u, ly - 6 * u); g.lineTo(ox - 8 * u, oy + 6 * u); g.lineTo(ox + 150 * u, oy + 6 * u); g.stroke();
      txt('LISBOA', ox, oy, 15 * u, 800, INK, 'left', 2.5); txt('38.72°N  9.14°W', ox, oy + 22 * u, 13 * u, 600, TEAL, 'left', 1); g.globalAlpha = 1; }
    // the wordmark: revealed behind a blade of light that crosses the frame
    const mS = Math.min(port ? 84 : 104, (W * (port ? 0.86 : 0.7)) / (tw('PrompTugal.news', 100, 800, -2) / 100)), sp = -mS * 0.02;
    const w1 = tw('PrompTugal', mS, 800, sp), mW = w1 + tw('.news', mS, 800, sp), mx = W / 2 - mW / 2, my = port ? H * 0.25 : H * 0.36;
    const bx = lerp(mx - 40 * u, mx + mW + 40 * u, ease(prog(t, T_SWEEP[0], T_SWEEP[1]))), swept = t >= T_SWEEP[0];
    if (swept) {
      const sc = 1 + 0.02 * prog(t, HIT, 3);
      g.save(); g.translate(W / 2, my); g.scale(sc, sc); g.translate(-W / 2, -my);
      g.beginPath(); g.rect(0, 0, t >= HIT ? W : bx, H); g.clip();
      txt('PrompTugal', mx, my, mS, 800, INK, 'left', sp); txt('.news', mx + w1, my, mS, 800, AMBER, 'left', sp);
      // the hit: the whole word glows once
      const hf = t >= HIT ? Math.exp(-(t - HIT) / 0.18) : 0;
      if (hf > 0.01) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(255,250,235,${0.7 * hf})`; g.fillRect(mx - 10, my - mS, mW + 20, mS * 1.3); g.globalCompositeOperation = 'source-over'; }
      g.restore();
    }
    // the blade itself: a tall soft band with a hot core, and a streak along the baseline
    const ba = sstep(prog(t, T_SWEEP[0], T_SWEEP[0] + 0.08)) * (1 - sstep(prog(t, HIT - 0.04, HIT + 0.14)));
    if (ba > 0) {
      g.globalCompositeOperation = 'lighter'; g.globalAlpha = ba;
      const bw = 140 * u, lg = g.createLinearGradient(bx - bw, 0, bx + 12 * u, 0); lg.addColorStop(0, 'rgba(95,208,197,0)'); lg.addColorStop(0.75, 'rgba(95,208,197,0.18)'); lg.addColorStop(0.97, 'rgba(255,240,205,0.85)'); lg.addColorStop(1, 'rgba(255,240,205,0)');
      g.fillStyle = lg; g.fillRect(bx - bw, 0, bw + 12 * u, H);
      const vg = g.createRadialGradient(bx, my - mS * 0.35, 0, bx, my - mS * 0.35, 120 * u); vg.addColorStop(0, 'rgba(255,230,170,0.7)'); vg.addColorStop(1, 'rgba(255,200,87,0)'); g.fillStyle = vg; g.fillRect(bx - 120 * u, my - mS * 0.35 - 120 * u, 240 * u, 240 * u);
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    }
    // a rule under the wordmark, drawn by the blade, and the line
    if (swept) { const rx = t >= HIT ? mx + mW : Math.min(bx, mx + mW); if (rx > mx) { g.fillStyle = AMBER; g.globalAlpha = 0.9; g.fillRect(mx, my + mS * 0.24, rx - mx, Math.max(2, 3 * u)); g.globalAlpha = 1; } }
    const lk = sstep(prog(t, T_LINE[0], T_LINE[1]));
    /* the line: 28 px at 720 wide in portrait, about 30 px in landscape, ink at 90% (design.c and the creative director, 30 Nov) */
    const lS = Math.round(Math.max(mS * 0.3, (port ? 28 : 30) * u)), lY = my + mS * 0.24 + Math.max(mS * 0.5, 40 * u);
    if (lk > 0) { g.globalAlpha = 0.9 * lk; txt(LINE, W / 2, lY + (1 - lk) * 14 * u, lS, 400, INK, 'center', mS * 0.012); g.globalAlpha = 1; }
    /* the disclosure, 24 px, ink at 75%: in portrait under the line, clear of Instagram's buttons; in landscape bottom right */
    g.globalAlpha = 0.75;
    if (port) txt(LABEL, W / 2, lY + 16 * u + 24 * u, Math.round(24 * u), 500, INK, 'center', 0.3);
    else txt(LABEL, W - 24 * u, H - 22 * u, Math.round(24 * u), 500, INK, 'right', 0.3);
    g.globalAlpha = 1;
    hudTex.needsUpdate = true;

    renderer.autoClear = true; renderer.render(scene, cam);
    renderer.autoClear = false; renderer.render(hudScene, hudCam); renderer.autoClear = true;
  }
  function dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
