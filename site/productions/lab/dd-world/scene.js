// The wide world of dev-debriefs film-01: one web page, one door, and AWS as a far ring of service doors, with its twin.
// One scene of 22 s that the film plays in three slices:
//   0 to 8 s (beat 1): the payoff for two seconds (real ring above, glass twin below, both joined at the page's one door),
//     then the twin folds into the real ring and the camera settles on one window and the far ring; an empty dashed box
//     where a server would sit appears and fades out.
//   8 to 16 s (beat 6): the camera pulls out from the window; two keyrings, "read" and "change"; a line runs from the
//     page's door to every service door: the live ones open and spill amber, the twin-only ones frost over.
//   16 to 22 s (beat 7): the widest shot again, both worlds, then the end card.
// A lab scene (see ../harness.js for the contract). Every frame is a pure function of t; no randomness. Apache-2.0.
export const meta = {
  id: 'dd-world',
  title: 'One page, one door, two worlds',
  beat: 'A web page with one door, AWS as a far ring of service doors and a glass twin of it: the twin folds away, no server is needed, and later each door shows whether it answers live or from the twin.',
  seconds: 22,
  sources: [
    { title: 'Site__Platform__AWS, dev debrief 01 fact sheet, sections 1 and 3 and block c (README.md:2-6; consoles.js:14; bootstrap.yaml:19-22, 61-64)', url: 'https://github.com/SovereignWebsite/Site__Platform__AWS/blob/4d355ca/docs/team/briefs/2026-11-29__dev-debrief-01-facts.md' },
    { title: 'Site__Platform__AWS repository', url: 'https://github.com/SovereignWebsite/Site__Platform__AWS' },
  ],
};

// Everything a later film may change. Times are seconds from the start of each slice.
export const params = {
  services: [
    { name: 'STS', live: true }, { name: 'S3', live: true }, { name: 'Cost Explorer', live: true }, { name: 'Budgets', live: true },
    { name: 'CloudFormation', live: true }, { name: 'IAM', live: true },
    { name: 'Route 53', live: false }, { name: 'Lambda', live: false }, { name: 'Firehose', live: false },
    { name: 'CloudWatch Logs', live: false }, { name: 'CloudFront', live: false }, { name: 'CloudTrail', live: false },
  ],
  keyrings: ['read', 'change'],
  labels: { page: 'one web page', noServer: 'no server', real: 'real AWS', twin: 'twin: synthetic', live: 'LIVE', twinOnly: 'TWIN ONLY', strip: 'twin-only doors: synthetic data', synthetic: 'synthetic data' },
  endCard: { title: 'aws.platform.sovereignweb.site', lines: ['unofficial, not made or endorsed by Amazon Web Services', 'voice made by AI'] },
  slices: [{ beat: 1, from: 0, to: 8 }, { beat: 6, from: 8, to: 16 }, { beat: 7, from: 16, to: 22 }],
  beat1: { payoff: 3.0, fold: 1.4, serverIn: 4.55, serverOut: 5.5, direct: 6.35 },
  beat6: { pushIn: 0.8, keys: 0.95, live: 1.35, step: 0.34, twin: 3.65, pulses: 5.9 },
  beat7: { unfold: 1.4, card: 2.8 },
};

const NAVY = '#0b1420', INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5';
const SANS = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', MONO = '"JetBrains Mono", ui-monospace, Menlo, Consolas, monospace';
const SS = 3, DW = 26, DH = 31; // texture supersampling; a service door, in px of the 720-line frame
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
const cubic = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const soft = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const pop = (x) => { x = clamp(x); return x <= 0 ? 0 : 1 + 0.28 * Math.sin(Math.PI * x) * (1 - x); }; // a small overshoot

// Where things stand, in px of the settled frame (1280x720 or 720x1280), origin at the centre, y up.
const LAND = (() => {
  const doors = params.services.map((_, i, a) => { const th = (157 + (46 * i) / (a.length - 1)) * Math.PI / 180; return [800 + 500 * Math.cos(th), 40 + 500 * Math.sin(th)]; });
  return { portrait: false, win: [-340, 40], wdoor: [-160, 40], wdoorOut: [-146, 40], page: [-340, -105], keys: [[-300, -125], [-185, -125]], keyLabelBelow: false,
    server: [60, 40], serverLabel: [60, -24, 0.5, 0], doors, pillSide: 'left', real: [0, 200], twin: [0, -200], ringS: 0.8, wideZ: 0.68, wideC: [-35, -40], set1: [70, -20], six: [200, 6], z6: 1.16 };
})();
const PORT = (() => {
  const n = params.services.length, doors = params.services.map((_, i) => { const u = (i - (n - 1) / 2) / ((n - 1) / 2); return [262 - 18 * (1 - u * u) - 360, 640 - (470 + i * 48)]; });
  return { portrait: true, win: [0, 425], wdoor: [-160, 310], wdoorOut: [-160, 292], page: [0, 268], keys: [[70, 246], [200, 246]], keyLabelBelow: false,
    server: [180, 230], serverLabel: [90, 230, 1, 0.5], doors, trunkX: -160, pillX: 136, pillSide: 'right', real: [-150, -30], twin: [175, -30], ringS: 0.9, wideZ: 0.85, wideC: [-120, 60], set1: [0, 0], six: [0, -40], z6: 1.12 };
})();

export async function create({ canvas, THREE, reduced }) {
  try { await Promise.all([document.fonts.load(`400 24px ${SANS}`), document.fonts.load(`600 24px ${SANS}`), document.fonts.load(`400 24px ${MONO}`)]); } catch (e) { /* system fonts only */ }
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true }); renderer.setPixelRatio(1); renderer.autoClear = false; renderer.setClearColor(NAVY, 1);
  const trash = [], keep = (x) => { trash.push(x); return x; };
  const world = new THREE.Scene(), hud = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10), hudCam = new THREE.OrthographicCamera(0, 1, 0, -1, -10, 10);
  const quad = keep(new THREE.PlaneGeometry(1, 1)), seg = keep(new THREE.PlaneGeometry(1, 1).translate(0.5, 0, 0));

  // Textures drawn once on a 2D canvas, SS times oversampled so the push-ins stay sharp.
  const mctx = document.createElement('canvas').getContext('2d');
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = Math.ceil(w * SS); c.height = Math.ceil(h * SS); const x = c.getContext('2d'); x.scale(SS, SS); x.lineCap = 'round'; x.lineJoin = 'round'; draw(x, w, h);
    const t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return { tex: t, w, h }; };
  const fontOf = (o) => `${o.weight || 400} ${o.size || 24}px ${o.mono ? MONO : SANS}`;
  const wrap = (text, font, maxW) => { mctx.font = font; if (!maxW || mctx.measureText(text).width <= maxW) return [text]; const out = []; let line = '';
    for (const word of text.split(' ')) { const tr = line ? `${line} ${word}` : word; if (mctx.measureText(tr).width > maxW && line) { out.push(line); line = word; } else line = tr; } out.push(line); return out; };
  const text = (s, o = {}) => { const font = fontOf(o), size = o.size || 24, lines = wrap(s, font, o.maxW), pad = 4, lh = Math.round(size * 1.3); mctx.font = font;
    const w = Math.ceil(Math.max(...lines.map((l) => mctx.measureText(l).width))) + pad * 2, h = lh * lines.length + pad * 2;
    return tex(w, h, (x) => { x.font = font; x.fillStyle = o.color || INK; x.textBaseline = 'middle'; x.textAlign = o.align || 'left'; const ax = o.align === 'center' ? w / 2 : pad;
      lines.forEach((l, i) => x.fillText(l, ax, pad + lh * (i + 0.5) + size * 0.04)); }); };
  const rr = (x, X, Y, W, H, r) => { x.beginPath(); x.roundRect(X, Y, W, H, r); };
  const pillTex = (s, live) => { const font = fontOf({ size: 24, weight: 600 }); mctx.font = font; const tw = Math.ceil(mctx.measureText(s).width), w = tw + 30, h = 40;
    return tex(w, h, (x) => { rr(x, 1.5, 1.5, w - 3, h - 3, (h - 3) / 2); if (live) { x.fillStyle = AMBER; x.fill(); } else { x.fillStyle = NAVY; x.fill(); x.setLineDash([6, 5]); x.strokeStyle = TEAL; x.lineWidth = 2; x.stroke(); x.setLineDash([]); }
      x.font = font; x.fillStyle = live ? NAVY : TEAL; x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillText(s, w / 2, h / 2 + 1); }); };
  const doorTex = (kind) => tex(DW + 6, DH + 6, (x) => { const X = 3, Y = 3; x.lineWidth = 2;
    if (kind === 'twin') { rr(x, X, Y, DW, DH, 6); x.fillStyle = 'rgba(95,208,197,0.08)'; x.fill(); x.setLineDash([5, 4]); x.strokeStyle = TEAL; x.stroke(); x.setLineDash([]); x.fillStyle = TEAL; x.beginPath(); x.arc(X + DW - 7, Y + DH / 2 + 2, 2, 0, 7); x.fill(); return; }
    if (kind === 'open') { rr(x, X, Y, DW, DH, 6); x.fillStyle = 'rgba(255,200,87,0.22)'; x.fill(); x.strokeStyle = INK; x.stroke();
      x.beginPath(); x.moveTo(X + 1, Y + 1); x.lineTo(X + 9, Y + 6); x.lineTo(X + 9, Y + DH - 6); x.lineTo(X + 1, Y + DH - 1); x.closePath(); x.fillStyle = NAVY; x.fill(); x.stroke(); return; }
    rr(x, X, Y, DW, DH, 6); x.fillStyle = NAVY; x.fill(); x.strokeStyle = INK; x.stroke(); x.fillStyle = INK; x.beginPath(); x.arc(X + DW - 7, Y + DH / 2 + 2, 2, 0, 7); x.fill(); });
  const winTex = tex(364, 234, (x) => { const X = 2, Y = 2, W = 360, H = 230; rr(x, X, Y, W, H, 6); x.fillStyle = NAVY; x.fill(); x.lineWidth = 2; x.strokeStyle = INK; x.stroke();
    x.beginPath(); x.moveTo(X, Y + 34); x.lineTo(X + W, Y + 34); x.stroke(); x.globalAlpha = 0.55; for (const cx of [18, 33, 48]) { x.beginPath(); x.arc(X + cx, Y + 17, 4.2, 0, 7); x.stroke(); }
    x.globalAlpha = 0.35; rr(x, X + 66, Y + 9, 220, 16, 8); x.stroke(); x.beginPath(); x.moveTo(X + 96, Y + 34); x.lineTo(X + 96, Y + H); x.stroke();
    x.globalAlpha = 0.3; x.fillStyle = INK; for (let i = 0; i < 6; i++) { rr(x, X + 14, Y + 52 + i * 26, 66 - (i % 3) * 12, 6, 3); x.fill(); }
    x.globalAlpha = 0.2; for (let i = 0; i < 5; i++) { rr(x, X + 114, Y + 54 + i * 34, 228 - ((i * 53) % 90), 10, 3); x.fill(); } x.globalAlpha = 1; });
  const serverTex = tex(154, 104, (x) => { rr(x, 2, 2, 150, 100, 6); x.setLineDash([7, 6]); x.lineWidth = 2; x.strokeStyle = 'rgba(244,241,232,0.55)'; x.stroke(); });
  const keyTex = tex(44, 60, (x) => { x.lineWidth = 2; x.strokeStyle = INK; x.beginPath(); x.arc(22, 13, 10, 0, 7); x.stroke();
    const key = (cx, top, dir) => { x.beginPath(); x.arc(cx, top + 5, 5, 0, 7); x.stroke(); x.beginPath(); x.moveTo(cx, top + 10); x.lineTo(cx, top + 30); x.moveTo(cx, top + 24); x.lineTo(cx + 5 * dir, top + 24); x.moveTo(cx, top + 29); x.lineTo(cx + 5 * dir, top + 29); x.stroke(); };
    key(14, 21, -1); key(30, 23, 1); });
  const wedgeTex = tex(84, 64, (x, w, h) => { const g = x.createLinearGradient(w, 0, 0, 0); g.addColorStop(0, 'rgba(255,200,87,0.30)'); g.addColorStop(1, 'rgba(255,200,87,0)'); x.fillStyle = g;
    x.beginPath(); x.moveTo(w, h / 2 - DH / 2 + 2); x.lineTo(0, 0); x.lineTo(0, h); x.lineTo(w, h / 2 + DH / 2 - 2); x.closePath(); x.fill(); });
  const dotTex = tex(16, 16, (x) => { const g = x.createRadialGradient(8, 8, 0, 8, 8, 8); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.45, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 16, 16); });

  // A textured card. ax, ay: the anchor inside it (0 left or top, 1 right or bottom).
  const card = (scene, T, order = 5, color = 0xffffff) => { const m = new THREE.Mesh(quad, keep(new THREE.MeshBasicMaterial({ map: T.tex, color, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }))); m.renderOrder = order; m.userData.T = T; scene.add(m); return m; };
  const place = (m, x, y, s = 1, op = 1, ax = 0.5, ay = 0.5, sy = s) => { const T = m.userData.T; m.visible = op > 0.004 && s > 1e-4 && sy > 1e-4; m.scale.set(T.w * s, T.h * sy, 1);
    m.position.set(x + (0.5 - ax) * T.w * s, y + (ay - 0.5) * T.h * sy, 0); m.material.opacity = op; };
  // A line: solid, or dashed in world px, drawn on from its start by f.
  const line = (color, dash = 0, order = 3) => { const m = new THREE.Mesh(seg, keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false,
    uniforms: { uC: { value: new THREE.Color(color) }, uO: { value: 1 }, uL: { value: 1 }, uD: { value: dash }, uF: { value: 1 } },
    vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 uC; uniform float uO, uL, uD, uF; varying vec2 vU; void main(){ if (vU.x > uF) discard; float a = uO; if (uD > 0.0) a *= step(mod(vU.x * uL, uD * 1.8), uD); if (a < 0.003) discard; gl_FragColor = vec4(uC, a);\n#include <colorspace_fragment>\n}' })));
    m.renderOrder = order; world.add(m); return m; };
  const lay = (m, ax, ay, bx, by, w, f, op) => { const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy); m.visible = op > 0.004 && f > 0 && L > 0.5; m.position.set(ax, ay, 0); m.rotation.z = Math.atan2(dy, dx); m.scale.set(L, w, 1);
    const u = m.material.uniforms; u.uL.value = L; u.uF.value = f; u.uO.value = op; };

  // Ground: a navy wash and a faint dot grid that moves at 0.6 of the blocks (parallax).
  const bgU = { uRes: { value: new THREE.Vector2(1, 1) }, uCam: { value: new THREE.Vector2() }, uZ: { value: 1 }, uPx: { value: 1 } };
  const bgScene = new THREE.Scene(), bgCam = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1);
  bgScene.add(new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `uniform vec2 uRes, uCam; uniform float uZ, uPx;
      void main(){ vec2 q = gl_FragCoord.xy - 0.5 * uRes; float r = length(q / uRes.y);
        vec3 c = mix(vec3(0.071, 0.149, 0.227), vec3(0.043, 0.078, 0.125), smoothstep(0.05, 0.95, r));
        float z = pow(uZ, 0.6) * uPx; vec2 p = q / z + uCam * 0.6 * uZ / pow(uZ, 0.6) / 1.0; vec2 g = mod(p, 34.0) - 17.0;
        float d = length(g) * z; c = mix(c, vec3(0.957, 0.945, 0.91), 0.16 * smoothstep(1.6, 0.6, d));
        gl_FragColor = vec4(c, 1.0); }` }))));

  // The page: a browser window with one door.
  const win = card(world, winTex, 4), wdoor = card(world, doorTex('ink'), 6), pageLbl = card(world, text(params.labels.page, { color: 'rgba(244,241,232,0.8)' }), 6);
  const server = card(world, serverTex, 4), serverLbl = card(world, text(params.labels.noServer, { color: 'rgba(244,241,232,0.7)' }), 4);
  const keys = params.keyrings.map((k) => ({ icon: card(world, keyTex, 6), lbl: card(world, text(k, { mono: true })) }));
  const realLbl = card(world, text(params.labels.real, { weight: 600 }), 7), twinLbl = card(world, text(params.labels.twin, { weight: 600, color: TEAL }), 7);

  // The ring: each service a door with its name; its badge and lines for beat 6; the glass twin copy.
  const T_INK = doorTex('ink'), T_OPEN = doorTex('open'), T_TWIN = doorTex('twin'), P_LIVE = pillTex(params.labels.live, true), P_TWIN = pillTex(params.labels.twinOnly, false);
  let nLive = 0, nTwin = 0;
  const doors = params.services.map((s) => ({ s, k: s.live ? nLive++ : nTwin++, ink: card(world, T_INK, 6), open: card(world, T_OPEN, 6), frost: card(world, T_TWIN, 6), wedge: card(world, wedgeTex, 5),
    name: card(world, text(s.name, { mono: true }), 6), pill: card(world, s.live ? P_LIVE : P_TWIN, 8), glass: card(world, T_TWIN, 6), lineIn: line(s.live ? AMBER : TEAL, s.live ? 0 : 7, 3),
    dot: card(world, dotTex, 7, new THREE.Color(s.live ? AMBER : TEAL)) }));
  const pathReal = line(AMBER, 0, 3), pathTwin = line(TEAL, 8, 3), trunk = line(INK, 0, 2), payDots = [card(world, dotTex, 7, new THREE.Color(AMBER)), card(world, dotTex, 7, new THREE.Color(TEAL))];

  // Fixed to the frame: the strip label, "synthetic data", and the end card.
  const stripLbl = card(hud, text(params.labels.strip, { color: TEAL }), 10), synthLbl = card(hud, text(params.labels.synthetic, { color: TEAL }), 10);
  const veil = new THREE.Mesh(quad, keep(new THREE.MeshBasicMaterial({ color: NAVY, transparent: true, depthTest: false, depthWrite: false }))); veil.renderOrder = 20; hud.add(veil);
  const endFor = (maxW, big) => ({ title: card(hud, text(params.endCard.title, { size: big, weight: 600, align: 'center' }), 21),
    lines: params.endCard.lines.map((l) => card(hud, text(l, { size: 26, align: 'center', color: 'rgba(244,241,232,0.82)', maxW }), 21)) });
  const endL = endFor(1100, 54), endP = endFor(470, 38);

  let W = 0, H = 0;
  function render(tIn, w, h) {
    if (w !== W || h !== H) { W = w; H = h; renderer.setSize(w, h, false); }
    let t = clamp(tIn, 0, meta.seconds); if (reduced) t = t < params.slices[1].from ? params.slices[0].to - 0.4 : t < params.slices[2].from ? params.slices[1].to - 0.4 : meta.seconds - 0.2;
    const L = h > w ? PORT : LAND, px = Math.min(w, h) / 720, vw = w / px, vh = h / px, b1 = params.beat1, b6 = params.beat6, b7 = params.beat7;
    const t6 = t - params.slices[1].from, t7 = t - params.slices[2].from, slice = t < params.slices[1].from ? 1 : t < params.slices[2].from ? 6 : 7;

    // the camera and how doubled the world is (1: real ring and twin side by side; 0: one ring)
    let dbl, z, cx, cy;
    if (slice === 1) { const k = cubic((t - b1.payoff) / b1.fold); dbl = 1 - k; z = mix(L.wideZ * (1 + 0.015 * clamp(t / b1.payoff)), 1, k); cx = mix(L.wideC[0], L.set1[0], k); cy = mix(L.wideC[1], L.set1[1], k); }
    else if (slice === 6) { const k = cubic(t6 / b6.pushIn); dbl = 0; z = mix(1, L.z6, k); cx = mix(L.set1[0], L.six[0], k); cy = mix(L.set1[1], L.six[1], k); }
    else { const k = cubic(t7 / b7.unfold); dbl = k; z = mix(1, L.wideZ, k) * (1 - 0.01 * clamp((t7 - b7.unfold) / 3)); cx = mix(L.set1[0], L.wideC[0], k); cy = mix(L.set1[1], L.wideC[1], k); }
    const hw = vw / 2 / z, hh = vh / 2 / z; cam.left = cx - hw; cam.right = cx + hw; cam.top = cy + hh; cam.bottom = cy - hh; cam.updateProjectionMatrix();
    bgU.uRes.value.set(w, h); bgU.uCam.value.set(cx, cy); bgU.uZ.value = z; bgU.uPx.value = px;
    const cs = Math.max(1, 1 / z), ts = 1 / z; // must-read labels never drop under the text floor

    // the page
    place(win, L.win[0], L.win[1], 1, slice === 6 ? mix(1, 0.25, cubic(t6 / b6.pushIn)) : 1); place(wdoor, L.wdoor[0], L.wdoor[1]);
    place(pageLbl, L.page[0], L.page[1], cs, slice === 6 ? 0 : 1, L.portrait ? 0.5 : 0.5, 0.5);
    const sIn = soft((t - b1.serverIn) / 0.45), sOut = cubic((t - b1.serverOut) / 0.9), sOp = slice === 1 ? sIn * (1 - sOut) : 0;
    place(server, L.server[0], L.server[1], 1 - 0.12 * sOut, sOp); place(serverLbl, L.serverLabel[0], L.serverLabel[1], 1, sOp, L.serverLabel[2], L.serverLabel[3]);
    const kOp = slice === 6 ? soft((t6 - b6.keys) / 0.4) : 0;
    keys.forEach((k, i) => { const [x, y] = L.keys[i], dy = 8 * (1 - kOp); place(k.icon, x, y + dy, 1, kOp);
      if (L.keyLabelBelow) place(k.lbl, x, y - 34 + dy, ts, kOp, 0.5, 0); else place(k.lbl, x + 24, y + dy, ts, kOp, 0, 0.5); });

    // the rings
    const n = doors.length, anc = L.doors.reduce((a, d) => [a[0] + d[0] / n, a[1] + d[1] / n], [0, 0]), rs = mix(1, L.ringS, dbl);
    const realAt = (d) => [anc[0] + dbl * L.real[0] + rs * (d[0] - anc[0]), anc[1] + dbl * L.real[1] + rs * (d[1] - anc[1])];
    const twinS = Math.max(0.0001, dbl) * L.ringS, twinFold = L.portrait ? [rs, rs] : [rs, twinS / L.ringS * L.ringS];
    const twinAt = (d) => [anc[0] + dbl * L.twin[0] + twinFold[0] * (d[0] - anc[0]) * (L.portrait ? soft(dbl * 1.2) : 1), anc[1] + dbl * L.twin[1] + twinFold[1] * (d[1] - anc[1])];
    const nameOp = 1 - soft(dbl / 0.3), twinOp = soft(dbl * 1.6), wo = L.wdoorOut;
    doors.forEach((d, i) => { const [x, y] = realAt(L.doors[i]), live = d.s.live;
      let st = 0, lineF = 0, pillK = 0;
      if (slice === 6) { const s0 = live ? b6.live + d.k * b6.step : b6.twin + d.k * b6.step; lineF = cubic((t6 - s0) / 0.32); st = soft((t6 - s0 - 0.3) / 0.3); pillK = clamp((t6 - s0 - 0.28) / 0.3); }
      place(d.ink, x, y, rs, 1 - st); place(d.open, x, y, rs, live ? st : 0); place(d.frost, x, y, rs, live ? 0 : st);
      place(d.wedge, x - DW / 2 * rs, y, rs * (0.6 + 0.4 * st), live ? st : 0, 1, 0.5);
      place(d.name, x + (DW / 2 + 8) * rs, y, ts, nameOp, 0, 0.5);
      const ps = pop(pillK) * ts; if (L.pillSide === 'left') place(d.pill, x - DW / 2 - 12, y, ps, pillK > 0 ? 1 : 0, 1, 0.5); else place(d.pill, L.pillX, y, ps, pillK > 0 ? 1 : 0, 0, 0.5);
      // the line from the page's door to this door, and the calls that run along it
      const ex = x - DW / 2 - 1; let pts;
      if (L.portrait) { pts = [[L.trunkX, y], [ex, y]]; } else pts = [[wo[0], wo[1]], [ex, y]];
      lay(d.lineIn, pts[0][0], pts[0][1], pts[1][0], pts[1][1], 2, lineF, slice === 6 ? (live ? 0.95 : 0.9) : 0);
      const pu = slice === 6 ? soft((t6 - b6.pulses) / 0.5) : 0, ph = ((t6 * 0.55 + i * 0.137) % 1 + 1) % 1, full = L.portrait ? [[wo[0], wo[1]], [L.trunkX, y], [ex, y]] : pts;
      const segL = []; let tot = 0; for (let j = 1; j < full.length; j++) { const l = Math.hypot(full[j][0] - full[j - 1][0], full[j][1] - full[j - 1][1]); segL.push(l); tot += l; }
      let r = ph * tot, j = 0; while (j < segL.length - 1 && r > segL[j]) { r -= segL[j]; j++; } const u = segL[j] ? r / segL[j] : 0;
      place(d.dot, mix(full[j][0], full[j + 1][0], u), mix(full[j][1], full[j + 1][1], u), 0.7, pu * soft(ph / 0.08) * (1 - soft((ph - 0.9) / 0.1)));
      const [gx, gy] = twinAt(L.doors[i]); place(d.glass, gx, gy, rs, twinOp, 0.5, 0.5, L.portrait ? rs : twinFold[1]); });
    lay(trunk, wo[0], wo[1], wo[0], L.doors[n - 1][1], 2, slice === 6 && L.portrait ? cubic((t6 - b6.keys) / 0.45) : 0, 0.45);

    // the payoff: the page's one door joins both worlds
    const mid = Math.floor((n - 1) / 2), entry = (at) => { if (L.portrait) { const p = at(L.doors[0]); return [p[0], p[1] + DH / 2 * rs + 2]; } const a = at(L.doors[mid]), b = at(L.doors[mid + 1]); return [Math.min(a[0], b[0]) - DW / 2 * rs - 4, (a[1] + b[1]) / 2]; };
    const eR = entry(realAt), eT = entry(twinAt), payF = soft(dbl * 1.25);
    const dF = slice === 1 ? cubic((t - b1.direct) / 0.8) : 0; lay(pathReal, wo[0], wo[1], eR[0], eR[1], 2.4, Math.max(dbl > 0.15 ? 1 : 0, dF), Math.max(soft((dbl - 0.15) / 0.5), dF > 0 ? 0.9 : 0)); lay(pathTwin, wo[0], wo[1], eT[0], eT[1], 2.4, payF, payF);
    const pt = (((t - (slice === 7 ? params.slices[2].from + b7.unfold : 0)) * 0.7) % 1 + 1) % 1, pOp = soft((dbl - 0.6) / 0.3) * soft(pt / 0.1) * (1 - soft((pt - 0.85) / 0.15));
    const dp = clamp((t - b1.direct - 0.8) / 0.75), dOp = slice === 1 && dp > 0 && dp < 1 ? soft(dp / 0.1) * (1 - soft((dp - 0.85) / 0.15)) : 0;
    place(payDots[0], mix(wo[0], eR[0], dOp > 0 ? dp : pt), mix(wo[1], eR[1], dOp > 0 ? dp : pt), 0.9 / z, Math.max(pOp, dOp)); place(payDots[1], mix(wo[0], eT[0], pt), mix(wo[1], eT[1], pt), 0.8 / z, pOp);
    const lOp = soft((dbl - 0.55) / 0.35);
    if (L.portrait) { const a = realAt(L.doors[0]), b = twinAt(L.doors[0]); place(realLbl, a[0] - 24, a[1], cs, lOp, 1, 0.5); place(twinLbl, b[0] - 8, b[1] + 46, cs, lOp, 0, 0.5); }
    else { place(realLbl, eR[0] - 26 * cs, eR[1] + 12 * cs, cs, lOp, 1, 1); place(twinLbl, eT[0] - 26 * cs, eT[1] - 12 * cs, cs, lOp, 1, 0); }

    // fixed to the frame
    hudCam.left = 0; hudCam.right = vw; hudCam.top = 0; hudCam.bottom = -vh; hudCam.updateProjectionMatrix();
    const safe = 0.05 * Math.min(vw, vh) + (L.portrait ? 0 : 0.05 * vw - 0.05 * vh);
    const stripOp = slice === 6 ? soft((t6 - b6.twin - 0.2) / 0.4) : 0; place(stripLbl, vw - safe, -0.05 * vh, 1, stripOp, 1, 0);
    const card7 = slice === 7 ? soft((t7 - b7.card) / 0.8) : 0; place(synthLbl, vw - safe, -0.05 * vh, 1, soft((dbl - 0.5) / 0.4) * (1 - card7), 1, 0);
    veil.visible = card7 > 0.004; veil.scale.set(vw, vh, 1); veil.position.set(vw / 2, -vh / 2, 0); veil.material.opacity = 0.84 * card7;
    for (const E of [endL, endP]) { const on = (E === endP) === L.portrait, c0 = L.portrait ? 0.4 : 0.4; let y = -c0 * vh - 0;
      const items = [E.title, ...E.lines], gap = [0, 26, 8], hs = items.map((m) => m.userData.T.h); const total = hs.reduce((a, b) => a + b, 0) + gap[1] + gap[2]; y = -c0 * vh + total / 2;
      items.forEach((m, i) => { y -= gap[i] || 0; const k = soft((t7 - b7.card - 0.15 * i) / 0.8); place(m, vw / 2, y - 6 * (1 - k), 1, on && slice === 7 ? k : 0, 0.5, 0); y -= hs[i]; }); }

    renderer.clear(); renderer.render(bgScene, bgCam); renderer.render(world, cam); renderer.render(hud, hudCam);
  }
  return { render, dispose() { for (const x of trash) x.dispose(); renderer.dispose(); } };
}
